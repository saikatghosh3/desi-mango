import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import { reviewSchema } from "@/lib/schemas";
import { ObjectId } from "mongodb";

export async function GET() {
  try {
    const collection = await dbConnect(collections.REVIEWS);
    const reviews = await collection
      .find({ status: "approved" })
      .sort({ createdAt: -1 })
      .limit(24)
      .project({ name: 1, rating: 1, message: 1, createdAt: 1 })
      .toArray();

    return NextResponse.json({
      success: true,
      data: reviews.map((r) => ({
        _id: r._id.toString(),
        name: r.name,
        rating: r.rating,
        message: r.message,
        createdAt: r.createdAt,
      })),
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors.map((e) => e.message).join(", ") },
        { status: 400 },
      );
    }

    const collection = await dbConnect(collections.REVIEWS);
    const doc = {
      name: parsed.data.name.trim(),
      phone: parsed.data.phone?.trim() || "",
      rating: parsed.data.rating,
      message: parsed.data.message.trim(),
      status: "approved",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await collection.insertOne(doc);

    return NextResponse.json({
      success: true,
      data: {
        _id: result.insertedId.toString(),
        name: doc.name,
        rating: doc.rating,
        message: doc.message,
        createdAt: doc.createdAt,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to submit review" }, { status: 500 });
  }
}
