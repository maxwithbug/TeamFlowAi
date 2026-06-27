"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/errors/logger";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, { source: "global-error-boundary" });
  }, [error]);

  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-6 text-white">
          <h2 className="text-2xl font-semibold">Application crashed</h2>
          <p className="mt-2 max-w-md text-center text-sm text-zinc-300">
            A global application error occurred. Refreshing the page or retrying
            can help.
          </p>
          <button
            onClick={() => reset()}
            className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-950"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
