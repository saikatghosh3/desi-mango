import { NextResponse } from "next/server";
import { isAuthError, verifyAdminRequest } from "@/lib/auth/session";

export async function GET(request) {
  try {
    const session = await verifyAdminRequest(request);
    return NextResponse.json({
      success: true,
      user: { email: session.email, role: session.role },
    });
  } catch (error) {
    if (isAuthError(error)) {
      return NextResponse.json({ success: false }, { status: error.status || 401 });
    }
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
