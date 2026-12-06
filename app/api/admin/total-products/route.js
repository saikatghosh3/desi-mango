import { NextResponse } from "next/server";
import { collections, dbConnect } from "../../../../lib/dbConnect";
import { isAuthError, verifyAdminRequest } from "../../../../lib/auth/session";

export async function GET(request) {
  try {
    await verifyAdminRequest(request); // 🔒 Reject unauthenticated requests

    const collection = await dbConnect(collections.PRODUCTS);
    const count = await collection.countDocuments();
    return NextResponse.json({ success: true, count }, { status: 200 });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: error.status || 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
