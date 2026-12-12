import { failure, success } from "@/errors/response";
import { AppError } from "@/errors/AppError";
import { assertSameOrigin } from "./auth";
import { adminUsersService } from "./users";

export async function listAdmins() {
  try { return success(await adminUsersService.list()); }
  catch (error) { return failure(error); }
}

export async function createAdmin(request: Request) {
  try {
    assertSameOrigin(request);
    const text = await request.text();
    if (text.length > 2048) throw AppError.badRequest("Request body is too large");
    return success(await adminUsersService.create(JSON.parse(text)), 201);
  } catch (error) { return failure(error); }
}

export async function deleteAdmin(request: Request, context: { params: Promise<{ id: string }> }) {
  try { assertSameOrigin(request); return success(await adminUsersService.remove((await context.params).id)); }
  catch (error) { return failure(error); }
}
