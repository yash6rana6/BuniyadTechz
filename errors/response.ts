import { randomUUID } from "node:crypto";
import { ZodError } from "zod";
import { AppError } from "./AppError";

export function success(data: unknown, status = 200) {
  const requestId = randomUUID();
  return Response.json(
    { success: true, data, requestId },
    { status, headers: { "X-Request-ID": requestId } },
  );
}

export function failure(error: unknown) {
  const requestId = randomUUID();
  let handled: AppError;
  if (error instanceof AppError) handled = error;
  else if (error instanceof ZodError)
    handled = AppError.badRequest(
      "Validation failed",
      error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    );
  else if (error instanceof SyntaxError)
    handled = AppError.badRequest("Malformed JSON body");
  else {
    handled = new AppError(
      500,
      "INTERNAL_ERROR",
      "An unexpected error occurred",
    );
    console.error(
      `[${requestId}]`,
      error instanceof Error ? error.name : "UnknownError",
    );
  }
  return Response.json(
    {
      success: false,
      error: {
        code: handled.code,
        message: handled.message,
        ...(handled.details ? { details: handled.details } : {}),
      },
      requestId,
    },
    { status: handled.statusCode, headers: { "X-Request-ID": requestId } },
  );
}
