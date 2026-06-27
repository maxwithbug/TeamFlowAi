type ErrorContext = Record<string, unknown>;

function normalizeError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }

  if (typeof error === "string") {
    return new Error(error);
  }

  return new Error("An unexpected error occurred");
}

export function logError(error: unknown, context: ErrorContext = {}) {
  const normalized = normalizeError(error);
  const payload = {
    message: normalized.message,
    ...(Object.keys(context).length ? { context } : {}),
  };

  if (process.env.NODE_ENV !== "production") {
    console.error("[TeamFlow Error]", payload, normalized.stack);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("app:error", { detail: payload }));
  }

  return payload;
}

export function logWarning(message: string, context: ErrorContext = {}) {
  if (process.env.NODE_ENV !== "production") {
    console.warn("[TeamFlow Warning]", message, context);
  }
}

export function reportError(error: unknown, context: ErrorContext = {}) {
  return logError(error, context);
}
