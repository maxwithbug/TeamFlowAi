"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/errors/logger";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, { source: "route-error-boundary" });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 text-center">
      <h2 className="text-2xl font-semibold text-zinc-900">
        Something went wrong
      </h2>
      <p className="mt-2 max-w-md text-sm text-zinc-600">
        A route-level error interrupted this page. You can retry to recover it.
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white"
      >
        Try again
      </button>
    </div>
  );
}
