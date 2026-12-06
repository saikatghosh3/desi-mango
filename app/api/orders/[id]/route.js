import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../lib/auth/session";
import { ALL_ORDER_STATUSES, getOrderStatusMeta } from "../../../../lib/orderStatus";

const allowedStatuses = new Set(ALL_ORDER_STATUSES);

export async function PATCH(req, { params }) {
  try {
    await verifyAdminRequest(req);

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid order ID" },
        { status: 400 },
      );
    }

    const body = await req.json().catch(() => ({}));
    const status = body?.status;
    const note = typeof body?.note === "string" ? body.note.slice(0, 200) : "";

    if (!allowedStatuses.has(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status" },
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

    if (order.status === status) {
      return NextResponse.json({
        success: true,
        message: "Status is already up to date",
      });
    }

    const updatedAt = new Date();
    const setFields = { status, updatedAt };

    if (status === "delivered") setFields.deliveredAt = updatedAt;
    if (status === "cancelled") setFields.cancelledAt = updatedAt;

    await collection.updateOne(
      { _id: orderObjectId },
      {
        $set: setFields,
        $push: {
          statusHistory: {
            status,
            at: updatedAt,
            note: note || getOrderStatusMeta(status).description,
          },
        },
      },
    );

    return NextResponse.json({
      success: true,
      message: "Status updated",
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: error.status || 401 },
      );
    }

    console.error("PATCH API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await verifyAdminRequest(req);

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid order ID" },
        { status: 400 },
      );
    }

    const collection = await dbConnect(collections.ORDERS);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Order deleted",
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: error.status || 401 },
      );
    }

    console.error("DELETE API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
