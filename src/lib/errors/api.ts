import { NextResponse } from "next/server";
import { z } from "zod";
import { logError } from "@/lib/errors/logger";

export function createApiErrorResponse(
  error: unknown,
  options: { status?: number; message?: string } = {},
) {
  const status = options.status ?? 500;
  const message = options.message ?? (error instanceof Error ? error.message : "Unexpected error");

  logError(error, { source: "api-route", status });

  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status },
  );
}

export function parseJsonBody<T>(body: unknown, schema: z.ZodType<T>) {
  if (typeof body !== "object" || body === null) {
    throw new Error("Request body must be an object");
  }

  return schema.parse(body) as T;
}
