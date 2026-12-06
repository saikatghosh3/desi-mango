import { NextResponse } from "next/server";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../lib/auth/session";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(request) {
  try {
    await verifyAdminRequest(request);

    const { searchParams } = new URL(request.url);
    const page = Math.max(parseInt(searchParams.get("page"), 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(searchParams.get("limit"), 10) || 12, 1),
      50,
    );
    const search = (searchParams.get("search") || "").trim().slice(0, 80);
    const skip = (page - 1) * limit;

    const match = {
      "customer.phone": { $exists: true, $ne: "" },
    };

    if (search) {
      const safeSearch = escapeRegex(search);
      match.$or = [
        { "customer.name": { $regex: safeSearch, $options: "i" } },
        { "customer.phone": { $regex: safeSearch, $options: "i" } },
        { "customer.email": { $regex: safeSearch, $options: "i" } },
      ];
    }

    const collection = await dbConnect(collections.ORDERS);
    const result = await collection
      .aggregate([
        { $match: match },
        { $sort: { createdAt: 1 } },
        {
          $group: {
            _id: "$customer.phone",
            name: { $last: "$customer.name" },
            email: { $last: "$customer.email" },
            orders: { $sum: 1 },
            totalSpent: { $sum: "$total" },
            lastOrderAt: { $last: "$createdAt" },
            lastOrderId: { $last: "$orderId" },
            lastStatus: { $last: "$status" },
          },
        },
        { $sort: { lastOrderAt: -1 } },
        {
          $facet: {
            data: [{ $skip: skip }, { $limit: limit }],
            meta: [{ $count: "total" }],
          },
        },
      ])
      .toArray();

    const customers = (result[0]?.data || []).map((customer) => ({
      phone: customer._id,
      name: customer.name || "",
      email: customer.email || "",
      orders: customer.orders || 0,
      totalSpent: Number(customer.totalSpent) || 0,
      lastOrderAt: customer.lastOrderAt || null,
      lastOrderId: customer.lastOrderId || "",
      lastStatus: customer.lastStatus || "pending",
    }));

    const totalCustomers = result[0]?.meta?.[0]?.total || 0;

    return NextResponse.json({
      success: true,
      customers,
      totalCustomers,
      totalPages: Math.ceil(totalCustomers / limit),
      currentPage: page,
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: error.status || 401 },
      );
    }

    console.error("Customers GET error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
