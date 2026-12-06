import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { collections, dbConnect } from "../../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../../lib/auth/session";
import {
  buildCouponData,
  serializeCoupon,
} from "../../../../../lib/coupons";

export async function PATCH(req, { params }) {
  try {
    await verifyAdminRequest(req);

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid coupon ID" },
        { status: 400 },
      );
    }

    const body = await req.json().catch(() => ({}));
    const coupons = await dbConnect(collections.COUPONS);
    const orderObjectId = new ObjectId(id);
    const existing = await coupons.findOne({ _id: orderObjectId });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "কুপন পাওয়া যায়নি" },
        { status: 404 },
      );
    }

    const parsed = buildCouponData(body, existing);
    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    if (parsed.data.code !== existing.code) {
      const duplicate = await coupons.findOne({ code: parsed.data.code });
      if (duplicate) {
        return NextResponse.json(
          { success: false, message: "এই কোডের কুপন আগে থেকেই আছে" },
          { status: 409 },
        );
      }
    }

    const updatedAt = new Date();
    await coupons.updateOne(
      { _id: orderObjectId },
      { $set: { ...parsed.data, updatedAt } },
    );

    return NextResponse.json({
      success: true,
      message: "কুপন আপডেট হয়েছে",
      coupon: serializeCoupon({ ...existing, ...parsed.data, updatedAt }),
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }
    console.error("Coupon PATCH error:", error);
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
        { success: false, message: "Invalid coupon ID" },
        { status: 400 },
      );
    }

    const coupons = await dbConnect(collections.COUPONS);
    const result = await coupons.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: "কুপন পাওয়া যায়নি" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, message: "কুপন মুছে ফেলা হয়েছে" });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }
    console.error("Coupon DELETE error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
