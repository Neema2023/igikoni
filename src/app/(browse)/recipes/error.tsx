"use client";

import { useEffect } from "react";

export default function RecipesError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="rounded-2xl bg-white p-8 ring-1 ring-chili/40">
      <h1 className="font-display text-2xl font-bold">We could not load the recipes</h1>
      <p className="mt-2 text-muted">The recipe service did not respond. Check your connection and try again.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-full bg-leaf px-5 py-3 font-semibold text-white hover:bg-leaf-deep"
      >
        Try again
      </button>
    </div>
  );
}
