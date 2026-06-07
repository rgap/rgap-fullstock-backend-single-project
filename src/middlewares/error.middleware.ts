import type { Request, Response, NextFunction } from "express";

export function notFoundHandler(
  _req: Request,
  _res: Response,
  next: NextFunction
) {
  const error = Object.assign(new Error("Resource not found"), { status: 404 });
  next(error);
}

export function errorHandler(
  err: Error & { status?: number },
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  const status = err.status ?? 500;
  res.status(status).json({ error: err.message });
}
