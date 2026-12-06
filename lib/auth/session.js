import crypto from "node:crypto";

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days (seconds)

class AuthError extends Error {
  constructor(message, status = 401) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

export function isAuthError(error) {
  return error?.name === "AuthError";
}

export function getAdminEmail() {
  return (process.env.ADMIN_EMAIL || "admin@gmail.com").trim().toLowerCase();
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

function getSecret() {
  return process.env.AUTH_SECRET || "deshi-mango-dev-secret-change-me";
}

export function validateCredentials(email, password) {
  if (typeof email !== "string" || typeof password !== "string") return false;
  return email.trim().toLowerCase() === getAdminEmail() && password === getAdminPassword();
}

function sign(payload) {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createSessionToken(email) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: email,
    email,
    role: "admin",
    iat: now,
    exp: now + SESSION_MAX_AGE,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token) {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, signature] = parts;
  if (!payloadB64 || !signature) return null;

  if (!safeEqual(signature, sign(payloadB64))) return null;

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return null;
  }

  const now = Math.floor(Date.now() / 1000);
  if (!payload?.exp || payload.exp < now) return null;
  if (payload.role !== "admin") return null;
  if (String(payload.email || "").toLowerCase() !== getAdminEmail()) return null;

  return payload;
}

export function getRequestToken(request) {
  const authHeader = request?.headers?.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();
    if (token && token !== "undefined" && token !== "null") return token;
  }

  const cookieHeader = request?.headers?.get("cookie") || "";
  const match = cookieHeader.match(/(?:^|;\s*)admin_session=([^;]+)/);
  if (match) return decodeURIComponent(match[1]);

  return null;
}

export async function verifyAdminRequest(request) {
  const token = getRequestToken(request);
  if (!token) throw new AuthError("Missing authentication token", 401);

  const session = verifySessionToken(token);
  if (!session) throw new AuthError("Invalid or expired session", 401);

  return session;
}
