import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  getAdminEmail,
  validateCredentials,
} from "@/lib/auth/session";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const email = body?.email;
    const password = body?.password;

    if (!validateCredentials(email, password)) {
      return NextResponse.json(
        { success: false, error: "ভুল ইমেইল বা পাসওয়ার্ড" },
        { status: 401 },
      );
    }

    const adminEmail = getAdminEmail();
    const token = createSessionToken(adminEmail);

    const response = NextResponse.json({
      success: true,
      token,
      user: { email: adminEmail, role: "admin" },
    });

    response.cookies.set({
      name: SESSION_COOKIE,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Login failed" },
      { status: 500 },
    );
  }
}
