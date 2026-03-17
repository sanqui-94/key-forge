"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 antialiased">
        <div className="flex items-center justify-center min-h-screen">
          <div className="max-w-md w-full text-center px-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 mb-6">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>

            <h2 className="text-xl font-semibold mb-2">
              Something went wrong
            </h2>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-8 space-y-2">
              <p>A critical error occurred. Please try refreshing the page.</p>
              {error.digest && (
                <p className="text-xs text-zinc-400 font-mono">Error ID: {error.digest}</p>
              )}
            </div>

            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
