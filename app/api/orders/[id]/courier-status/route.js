import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { collections, dbConnect } from "../../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../../lib/auth/session";

const requiredEnv = ["STEADFAST_BASE_URL", "STEADFAST_API_KEY", "STEADFAST_SECRET_KEY"];

const getMissingEnv = () => requiredEnv.filter((key) => !process.env[key]);

const getStatusPath = (courier) => {
  if (courier?.trackingCode) return `/status_by_trackingcode/${courier.trackingCode}`;
  if (courier?.consignmentId) return `/status_by_cid/${courier.consignmentId}`;
  if (courier?.invoice) return `/status_by_invoice/${courier.invoice}`;
  return null;
};

const COURIER_STATUS_MAP = {
  delivered: "delivered",
  partial_delivered: "delivered",
  cancelled: "cancelled",
  cancelled_approval_pending: "cancelled",
  unknown_approval_pending: "cancelled",
};

const STATUS_NOTES = {
  delivered: "কুরিয়ার ডেলিভারি সম্পন্ন হয়েছে",
  cancelled: "কুরিয়ার কর্তৃক অর্ডার বাতিল হয়েছে",
};

export async function GET(req, { params }) {
  try {
    await verifyAdminRequest(req);

    const missingEnv = getMissingEnv();
    if (missingEnv.length) {
      return NextResponse.json(
        { success: false, message: `Missing courier config: ${missingEnv.join(", ")}` },
        { status: 500 },
      );
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid order ID" },
        { status: 400 },
      );
    }

    const collection = await dbConnect(collections.ORDERS);
    const orderObjectId = new ObjectId(id);
    const order = await collection.findOne({ _id: orderObjectId });

    if (!order) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 },
      );
    }

    const statusPath = getStatusPath(order.courier);
    if (!statusPath) {
      return NextResponse.json(
        { success: false, message: "Order has not been sent to courier yet" },
        { status: 400 },
      );
    }

    const response = await fetch(`${process.env.STEADFAST_BASE_URL}${statusPath}`, {
      headers: {
        "Api-Key": process.env.STEADFAST_API_KEY,
        "Secret-Key": process.env.STEADFAST_SECRET_KEY,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json().catch(() => null);

    if (!response.ok || data?.status !== 200) {
      throw new Error(data?.message || `Courier status check failed: ${response.status}`);
    }

    const checkedAt = new Date();
    const setFields = {
      "courier.deliveryStatus": data.delivery_status,
      "courier.lastStatusResponse": data,
      "courier.lastStatusCheckedAt": checkedAt,
      updatedAt: checkedAt,
    };
    const pushFields = {
      "courier.logs": {
        at: checkedAt,
        event: "status_checked",
        message: `Courier status: ${data.delivery_status || "unknown"}`,
        response: data,
      },
    };

    const mappedStatus = COURIER_STATUS_MAP[data.delivery_status];
    if (mappedStatus && mappedStatus !== order.status) {
      setFields.status = mappedStatus;
      if (mappedStatus === "delivered") setFields.deliveredAt = checkedAt;
      if (mappedStatus === "cancelled") setFields.cancelledAt = checkedAt;

      pushFields.statusHistory = {
        status: mappedStatus,
        at: checkedAt,
        note: STATUS_NOTES[mappedStatus] || `কুরিয়ার: ${data.delivery_status}`,
      };
    }

    await collection.updateOne(
      { _id: orderObjectId },
      { $set: setFields, $push: pushFields },
    );

    return NextResponse.json({
      success: true,
      message: "Courier status updated",
      deliveryStatus: data.delivery_status,
      response: data,
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }

    console.error("Courier status check failed:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Courier status check failed" },
      { status: 500 },
    );
  }
}
