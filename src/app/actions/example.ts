"use server";

import { handleServerActionError } from "@/lib/errors/server-actions";

export async function createExample() {
  try {
    throw new Error("Example server action failure");
  } catch (error) {
    return handleServerActionError(error, "Failed to create example");
  }
}
