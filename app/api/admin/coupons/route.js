import { NextResponse } from "next/server";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../lib/auth/session";
import { buildCouponData, serializeCoupon } from "../../../../lib/coupons";

export async function GET(req) {
  try {
    await verifyAdminRequest(req);

    const { searchParams } = new URL(req.url);
    const search = (searchParams.get("search") || "").trim().slice(0, 40);

    const coupons = await dbConnect(collections.COUPONS);
    const query = search
      ? {
          $or: [
            { code: { $regex: search.toUpperCase(), $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const list = await coupons
      .find(query)
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    return NextResponse.json({
      success: true,
      coupons: list.map(serializeCoupon),
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }
    console.error("Coupons GET error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    await verifyAdminRequest(req);

    const body = await req.json().catch(() => ({}));
    const parsed = buildCouponData(body);

    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    const coupons = await dbConnect(collections.COUPONS);
    const exists = await coupons.findOne({ code: parsed.data.code });

    if (exists) {
      return NextResponse.json(
        { success: false, message: "এই কোডের কুপন আগে থেকেই আছে" },
        { status: 409 },
      );
    }

    const createdAt = new Date();
    const result = await coupons.insertOne({
      ...parsed.data,
      usedCount: 0,
      createdAt,
      updatedAt: createdAt,
    });

    return NextResponse.json(
      {
        success: true,
        message: "কুপন তৈরি হয়েছে",
        coupon: serializeCoupon({
          ...parsed.data,
          _id: result.insertedId,
          usedCount: 0,
          createdAt,
        }),
      },
      { status: 201 },
    );
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }
    console.error("Coupons POST error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
