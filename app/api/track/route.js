import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { collections, dbConnect } from "../../../lib/dbConnect";
import {
  buildStatusTimeline,
  getOrderStatusMeta,
  normalizePhoneDigits,
} from "../../../lib/orderStatus";

const hashToken = (token) => createHash("sha256").update(token).digest("hex");

const maskPhone = (phone) => {
  const digits = normalizePhoneDigits(phone);
  if (digits.length !== 11) return digits ? "****" : "";
  return `${digits.slice(0, 3)}****${digits.slice(-3)}`;
};

const maskEmail = (email = "") => {
  const value = String(email).trim();
  const at = value.indexOf("@");
  if (at < 1) return "";
  const name = value.slice(0, at);
  const domain = value.slice(at);
  if (name.length <= 2) return `${name[0] || ""}***${domain}`;
  return `${name.slice(0, 2)}***${domain}`;
};

const findOrder = async (collection, orderKey) => {
  const cleanKey = orderKey.replace(/^#/, "").trim();
  const or = [{ orderId: cleanKey }];

  if (ObjectId.isValid(cleanKey)) {
    or.unshift({ _id: new ObjectId(cleanKey) });
  }

  return collection.findOne({ $or: or });
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderKey = (searchParams.get("order") || "").trim().slice(0, 64);
    const phone = normalizePhoneDigits(searchParams.get("phone") || "");
    const token = (searchParams.get("token") || "").trim();

    if (!orderKey) {
      return NextResponse.json(
        { success: false, message: "অর্ডার আইডি দিন" },
        { status: 400 },
      );
    }

    if (!token && phone.length !== 11) {
      return NextResponse.json(
        { success: false, message: "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন" },
        { status: 400 },
      );
    }

    const collection = await dbConnect(collections.ORDERS);
    const order = await findOrder(collection, orderKey);

    if (!order) {
      return NextResponse.json(
        { success: false, message: "এই তথ্য দিয়ে কোনো অর্ডার পাওয়া যায়নি" },
        { status: 404 },
      );
    }

    const tokenValid =
      token &&
      order.orderAccessHash &&
      hashToken(token) === order.orderAccessHash;
    const phoneValid =
      phone.length === 11 &&
      normalizePhoneDigits(order.customer?.phone) === phone;

    if (!tokenValid && !phoneValid) {
      return NextResponse.json(
        { success: false, message: "অর্ডার আইডি বা মোবাইল নম্বর মেলেনি" },
        { status: 403 },
      );
    }

    const meta = getOrderStatusMeta(order.status);
    const products = (order.products || []).map((product) => ({
      name: product.name || "",
      quantity: product.quantity || 1,
      price: product.price || 0,
      image: product.image || "",
      lineTotal: (product.price || 0) * (product.quantity || 1),
    }));

    const subtotal = products.reduce((sum, product) => sum + product.lineTotal, 0);
    const shipping = Number(order.shipping || 0);

    return NextResponse.json({
      success: true,
      data: {
        orderId: order.orderId || String(order._id),
        status: order.status,
        statusLabel: meta.label,
        statusDescription: meta.description,
        isCancelled: order.status === "cancelled",
        createdAt: order.createdAt || null,
        updatedAt: order.updatedAt || null,
        timeline: buildStatusTimeline(order),
        customer: {
          name: order.customer?.name || "",
          phone: maskPhone(order.customer?.phone),
          email: maskEmail(order.customer?.email),
          address: order.customer?.address || "",
        },
        products,
        subtotal,
        shipping,
        total: Number(order.total || subtotal + shipping),
        shippingLocation: order.shippingLocation || "inside",
        courier: order.courier?.trackingCode
          ? {
              trackingCode: order.courier.trackingCode,
              deliveryStatus: order.courier.deliveryStatus || "",
              provider: order.courier.provider || "steadfast",
            }
          : null,
      },
    });
  } catch (error) {
    console.error("Track order error:", error);
    return NextResponse.json(
      { success: false, message: "সার্ভার সমস্যা হয়েছে, আবার চেষ্টা করুন" },
      { status: 500 },
    );
  }
}
