import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import { contactSchema } from "@/lib/schemas";
import { verifyFirebaseToken, isAuthError } from "@/lib/firebase/verifyToken";
import { ObjectId } from "mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors.map((e) => e.message).join(", ") },
        { status: 400 },
      );
    }
    const collection = await dbConnect(collections.CONTACTS);
    await collection.insertOne({
      name: parsed.data.name.trim(),
      phone: parsed.data.phone.trim(),
      message: parsed.data.message.trim(),
      status: "new",
      createdAt: new Date(),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to submit message" }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    await verifyFirebaseToken(request);
    const collection = await dbConnect(collections.CONTACTS);
    const items = await collection.find({}).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({
      success: true,
      data: items.map((m) => ({
        _id: m._id.toString(),
        name: m.name,
        phone: m.phone,
        message: m.message,
        status: m.status || "new",
        createdAt: m.createdAt,
      })),
    });
  } catch (error) {
    if (isAuthError(error)) return NextResponse.json({ success: false, error: error.message }, { status: error.status });
    return NextResponse.json({ success: false, error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await verifyFirebaseToken(request);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid id" }, { status: 400 });
    }
    const collection = await dbConnect(collections.CONTACTS);
    await collection.deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error) {
    if (isAuthError(error)) return NextResponse.json({ success: false, error: error.message }, { status: error.status });
    return NextResponse.json({ success: false, error: "Failed to delete message" }, { status: 500 });
  }
}
