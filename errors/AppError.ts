export type ErrorDetail = { path?: string; message: string };

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: ErrorDetail[],
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace?.(this, this.constructor);
  }

  static badRequest(message: string, details?: ErrorDetail[]) {
    return new AppError(400, "BAD_REQUEST", message, details);
  }

  static notFound(message = "Resource not found") {
    return new AppError(404, "NOT_FOUND", message);
  }

  static unauthorized(message = "Authentication required") {
    return new AppError(401, "UNAUTHORIZED", message);
  }

  static forbidden(message = "Access denied") {
    return new AppError(403, "FORBIDDEN", message);
  }

  static unavailable(message = "Service temporarily unavailable") {
    return new AppError(503, "SERVICE_UNAVAILABLE", message);
  }
}
