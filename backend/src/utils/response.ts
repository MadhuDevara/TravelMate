import type { Response } from 'express';

export interface ApiResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  options?: { message?: string; statusCode?: number; meta?: ApiResponseMeta },
): void {
  res.status(options?.statusCode ?? 200).json({
    success: true,
    data,
    message: options?.message,
    meta: options?.meta,
  });
}
