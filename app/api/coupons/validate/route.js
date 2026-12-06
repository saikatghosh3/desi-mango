import { NextResponse } from "next/server";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import {
  getShippingCharge,
  normalizeCouponCode,
  validateCouponForSubtotal,
} from "../../../../lib/coupons";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const code = normalizeCouponCode(body?.code || "");
    const subtotal = Number(body?.subtotal);
    const shippingLocation =
      body?.shippingLocation === "outside" ? "outside" : "inside";

    if (!code) {
      return NextResponse.json(
        { success: false, message: "কুপন কোড দিন" },
        { status: 400 },
      );
    }

    if (!Number.isFinite(subtotal) || subtotal <= 0) {
      return NextResponse.json(
        { success: false, message: "অর্ডারে অন্তত একটি পণ্য থাকতে হবে" },
        { status: 400 },
      );
    }

    const coupons = await dbConnect(collections.COUPONS);
    const coupon = await coupons.findOne({ code });
    const check = validateCouponForSubtotal(coupon, subtotal);

    if (!check.ok) {
      return NextResponse.json(
        { success: false, message: check.message },
        { status: 400 },
      );
    }

    const shipping = getShippingCharge(shippingLocation);
    const total = Math.max(0, subtotal + shipping - check.discount);

    return NextResponse.json({
      success: true,
      message: "কুপন প্রয়োগ হয়েছে",
      coupon: {
        code: coupon.code,
        description: coupon.description || "",
        type: coupon.type,
        value: Number(coupon.value) || 0,
        maxDiscount: Number(coupon.maxDiscount) || 0,
        minOrder: Number(coupon.minOrder) || 0,
      },
      discount: check.discount,
      subtotal,
      shipping,
      total,
    });
  } catch (error) {
    console.error("Coupon validate error:", error);
    return NextResponse.json(
      { success: false, message: "সার্ভার সমস্যা হয়েছে" },
      { status: 500 },
    );
  }
}
