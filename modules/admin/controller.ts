import { z } from "zod";
import { failure, success } from "@/errors/response";
import { assertSameOrigin, changePassword, login, logout, requireAdmin } from "./auth";

export async function loginAdmin(request: Request) {
  try {
    assertSameOrigin(request);
    const body = z.object({ email: z.email(), password: z.string().min(1) }).parse(await request.json());
    await login(body.email, body.password, request);
    return success({ authenticated: true });
  } catch (error) { return failure(error); }
}

export async function logoutAdmin(request: Request) {
  try { assertSameOrigin(request); await logout(); return success({ authenticated: false }); }
  catch (error) { return failure(error); }
}

export async function adminSession() {
  try { const email = await requireAdmin(); return success({ email }); }
  catch (error) { return failure(error); }
}

export async function changeAdminPassword(request: Request) {
  try {
    assertSameOrigin(request);
    const email = await requireAdmin();
    const body = z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(12).max(200) }).parse(await request.json());
    await changePassword(email, body.currentPassword, body.newPassword);
    return success({ changed: true, signedOut: true });
  } catch (error) { return failure(error); }
}
