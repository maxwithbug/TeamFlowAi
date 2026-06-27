import { logError } from "@/lib/errors/logger";

export function handleServerActionError(error: unknown, fallbackMessage = "Something went wrong") {
  logError(error, { source: "server-action" });

  return {
    success: false,
    message: error instanceof Error ? error.message : fallbackMessage,
  };
}
