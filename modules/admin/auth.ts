import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getAdminEnv } from "@/config/env";
import { AppError } from "@/errors/AppError";
import { adminRepository } from "./repository";
import { hashPassword, verifyPassword } from "./password";

const cookieName = "btz_admin_session";
const lifetime = 60 * 60 * 8;

function signature(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export async function login(email: string, password: string, request: Request) {
  const env = getAdminEnv();
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = createHash("sha256").update(`${email.toLowerCase()}|${address}`).digest("hex");
  if (await adminRepository.attempts(key) >= 5) throw new AppError(429, "TOO_MANY_ATTEMPTS", "Too many sign-in attempts. Try again in 15 minutes.");
  const admin = await adminRepository.byEmail(email.trim(), true);
  const valid = admin ? verifyPassword(password, admin.passwordHash) : false;
  if (!valid) {
    await adminRepository.fail(key);
    throw AppError.unauthorized("Invalid email or password");
  }
  await adminRepository.clear(key);
  const payload = Buffer.from(JSON.stringify({ email: admin.email, version: admin.sessionVersion, exp: Math.floor(Date.now() / 1000) + lifetime, nonce: randomBytes(12).toString("hex") })).toString("base64url");
  (await cookies()).set(cookieName, `${payload}.${signature(payload, env.ADMIN_SESSION_SECRET)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: lifetime });
}

export async function logout() {
  (await cookies()).delete(cookieName);
}

export async function requireAdmin() {
  const env = getAdminEnv();
  const value = (await cookies()).get(cookieName)?.value;
  if (!value) throw AppError.unauthorized();
  const [payload, mac] = value.split(".");
  if (!payload || !mac) throw AppError.unauthorized();
  const expected = signature(payload, env.ADMIN_SESSION_SECRET);
  if (mac.length !== expected.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) throw AppError.unauthorized();
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (session.exp <= Date.now() / 1000 || !Number.isInteger(session.version)) throw Error();
    const admin = await adminRepository.byEmail(session.email);
    if (!admin || admin.sessionVersion !== session.version) throw Error();
    return session.email as string;
  } catch { throw AppError.unauthorized(); }
}

export async function changePassword(email: string, currentPassword: string, newPassword: string) {
  if (newPassword.length < 12 || newPassword.length > 200) throw AppError.badRequest("New password must be 12 to 200 characters");
  if (currentPassword === newPassword) throw AppError.badRequest("Choose a different password");
  const admin = await adminRepository.byEmail(email, true);
  if (!admin || !verifyPassword(currentPassword, admin.passwordHash)) throw AppError.unauthorized("Current password is incorrect");
  const changed = await adminRepository.replacePassword(email, admin.passwordHash, hashPassword(newPassword));
  if (!changed) throw AppError.badRequest("Password changed in another session. Sign in again.");
  await logout();
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  try {
    if (!origin || new URL(origin).origin !== new URL(request.url).origin) throw AppError.forbidden("Invalid request origin");
  } catch { throw AppError.forbidden("Invalid request origin"); }
}
