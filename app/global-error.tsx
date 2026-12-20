"use client";

import "./globals.css";

export default function GlobalError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-ink px-4 text-paper">
        <main className="max-w-2xl text-center">
          <h1 className="display text-7xl">
            Something went wrong.
          </h1>
          <p className="mt-5 leading-relaxed text-muted-dark">
            The page could not be displayed. Try loading it again.
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="mt-8 bg-sun px-6 py-3 font-bold uppercase text-ink"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
