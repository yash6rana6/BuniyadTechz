import { AppError } from "@/errors/AppError";
import { failure, success } from "@/errors/response";
import { assertSameOrigin } from "@/modules/admin/auth";
import { careersService } from "./service";

async function body(request: Request) {
  const text = await request.text();
  if (text.length > 10_000) throw AppError.badRequest("Request body is too large");
  return JSON.parse(text);
}

export async function applyForCareer(request: Request) {
  try { assertSameOrigin(request); return success(await careersService.apply(await body(request)), 201); }
  catch (error) { return failure(error); }
}
export async function listCareerApplications() {
  try { return success(await careersService.list()); }
  catch (error) { return failure(error); }
}
export async function updateCareerApplication(request: Request, context: { params: Promise<{ id: string }> }) {
  try { assertSameOrigin(request); return success(await careersService.updateStatus((await context.params).id, await body(request))); }
  catch (error) { return failure(error); }
}
