"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container">
      <div className="status-card" role="alert">
        <div className="status-emoji" aria-hidden="true">
          ⚠️
        </div>
        <h1 className="status-title">Something went wrong</h1>
        <p className="status-text">
          An unexpected error occurred while loading this page.
        </p>
        <button type="button" className="primary-btn" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}