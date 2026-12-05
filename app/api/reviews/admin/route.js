import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import { verifyFirebaseToken, isAuthError } from "@/lib/firebase/verifyToken";
import { ObjectId } from "mongodb";

export async function GET(request) {
  try {
    await verifyFirebaseToken(request);
    const collection = await dbConnect(collections.REVIEWS);
    const reviews = await collection.find({}).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({
      success: true,
      data: reviews.map((r) => ({
        _id: r._id.toString(),
        name: r.name,
        phone: r.phone || "",
        rating: r.rating,
        message: r.message,
        status: r.status || "approved",
        createdAt: r.createdAt,
      })),
    });
  } catch (error) {
    if (isAuthError(error)) return NextResponse.json({ success: false, error: error.message }, { status: error.status });
    return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await verifyFirebaseToken(request);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid review id" }, { status: 400 });
    }
    const collection = await dbConnect(collections.REVIEWS);
    await collection.deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error) {
    if (isAuthError(error)) return NextResponse.json({ success: false, error: error.message }, { status: error.status });
    return NextResponse.json({ success: false, error: "Failed to delete review" }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    await verifyFirebaseToken(request);
    const body = await request.json();
    const { id, status } = body || {};
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid review id" }, { status: 400 });
    }
    const nextStatus = status === "hidden" ? "hidden" : "approved";
    const collection = await dbConnect(collections.REVIEWS);
    await collection.updateOne({ _id: new ObjectId(id) }, { $set: { status: nextStatus, updatedAt: new Date() } });
    return NextResponse.json({ success: true });
  } catch (error) {
    if (isAuthError(error)) return NextResponse.json({ success: false, error: error.message }, { status: error.status });
    return NextResponse.json({ success: false, error: "Failed to update review" }, { status: 500 });
  }
}
