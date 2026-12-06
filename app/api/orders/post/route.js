import { randomBytes, createHash } from "crypto";
import { NextResponse } from "next/server";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import { orderSchema } from "../../../../lib/schemas";
import {
  getShippingCharge,
  normalizeCouponCode,
  validateCouponForSubtotal,
} from "../../../../lib/coupons";

const hashToken = (token) => createHash("sha256").update(token).digest("hex");

const generateOrderId = async (collection) => {
  const count = await collection.countDocuments();
  return String(count + 1);
};

export async function POST(req) {
  let claimedCouponId = null;

  try {
    const body = await req.json();
    const validation = orderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: validation.error.errors.map((error) => error.message).join(", "),
        },
        { status: 400 },
      );
    }

    const { couponCode, ...orderData } = validation.data;
    const createdAt = new Date();

    const subtotal = orderData.products.reduce(
      (sum, product) =>
        sum + Number(product.price || 0) * Number(product.quantity || 1),
      0,
    );
    const shipping = getShippingCharge(orderData.shippingLocation);

    let discount = 0;
    let appliedCoupon = null;
    let couponCollection = null;

    if (couponCode) {
      couponCollection = await dbConnect(collections.COUPONS);
      const coupon = await couponCollection.findOne({
        code: normalizeCouponCode(couponCode),
      });
      const check = validateCouponForSubtotal(coupon, subtotal, createdAt);

      if (!check.ok) {
        return NextResponse.json(
          { success: false, message: check.message },
          { status: 400 },
        );
      }

      const usageLimit = Number(coupon.usageLimit) || 0;
      const claim = await couponCollection.updateOne(
        usageLimit > 0
          ? { _id: coupon._id, $expr: { $lt: ["$usedCount", usageLimit] } }
          : { _id: coupon._id },
        { $set: { updatedAt: createdAt }, $inc: { usedCount: 1 } },
      );

      if (claim.modifiedCount === 0) {
        return NextResponse.json(
          { success: false, message: "কুপনের ব্যবহারসীমা শেষ হয়েছে" },
          { status: 400 },
        );
      }

      claimedCouponId = coupon._id;
      discount = check.discount;
      appliedCoupon = {
        code: coupon.code,
        type: coupon.type,
        value: Number(coupon.value) || 0,
        discount,
        description: coupon.description || "",
      };
    }

    const total = Math.max(0, subtotal + shipping - discount);
    const collection = await dbConnect(collections.ORDERS);
    const orderId = await generateOrderId(collection);
    const orderAccessToken = randomBytes(32).toString("hex");

    let result;
    try {
      result = await collection.insertOne({
        ...orderData,
        subtotal,
        shipping,
        discount,
        coupon: appliedCoupon,
        total,
        orderId,
        orderAccessHash: hashToken(orderAccessToken),
        createdAt,
        updatedAt: createdAt,
        status: "pending",
        statusHistory: [
          {
            status: "pending",
            at: createdAt,
            note: "অর্ডার গ্রহণ করা হয়েছে",
          },
        ],
      });
    } catch (insertError) {
      if (claimedCouponId) {
        await couponCollection?.updateOne(
          { _id: claimedCouponId },
          { $inc: { usedCount: -1 } },
        );
        claimedCouponId = null;
      }
      throw insertError;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Order saved successfully",
        id: result.insertedId,
        orderId,
        orderAccessToken,
      },
      { status: 201 },
    );
  } catch (error) {
    if (claimedCouponId) {
      try {
        const couponCollection = await dbConnect(collections.COUPONS);
        await couponCollection.updateOne(
          { _id: claimedCouponId },
          { $inc: { usedCount: -1 } },
        );
      } catch {
        // ignore rollback failure
      }
    }

    console.error("API POST Error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
