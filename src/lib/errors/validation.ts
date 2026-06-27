import { z, type ZodTypeAny } from "zod";

export function validateData<T>(schema: ZodTypeAny, data: unknown): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    throw new z.ZodError(result.error.issues);
  }

  return result.data as T;
}

export function getValidationErrorMessage(error: unknown) {
  if (error instanceof z.ZodError) {
    return error.issues.map((issue) => issue.message).join(", ");
  }

  return "Validation failed";
}
