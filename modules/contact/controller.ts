import { contactService } from "./service";
import { success, failure } from "../../errors/response";
import { AppError } from "../../errors/AppError";

export async function createEnquiry(request: Request) {
  try {
    const body = await request.text();
    if (body.length > 32_768)
      throw AppError.badRequest("Request body is too large");
    const data = await contactService.create(JSON.parse(body));
    return success(data, 201);
  } catch (error) {
    return failure(error);
  }
}
