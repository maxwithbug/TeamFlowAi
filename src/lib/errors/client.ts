"use client";

import { useCallback, useEffect, useState } from "react";
import { logError } from "@/lib/errors/logger";

export function useAppError() {
  const [error, setError] = useState<string | null>(null);

  const reportError = useCallback((err: unknown, context: Record<string, unknown> = {}) => {
    const normalized = err instanceof Error ? err : new Error("Unexpected client error");
    setError(normalized.message);
    logError(normalized, { source: "client-hook", ...context });
  }, []);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ message?: string }>;
      if (customEvent.detail?.message) {
        setError(customEvent.detail.message);
      }
    };

    window.addEventListener("app:error", handler as EventListener);
    return () => {
      window.removeEventListener("app:error", handler as EventListener);
    };
  }, []);

  return {
    error,
    reportError,
    clearError: () => setError(null),
  };
}
