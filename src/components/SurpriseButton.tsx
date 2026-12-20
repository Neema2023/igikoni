"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SurpriseButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function surprise() {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/recipes/random", { cache: "no-store" });
      if (!res.ok) throw new Error("bad response");
      const { id } = (await res.json()) as { id: number };
      router.push(`/recipes/${id}`);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={surprise}
        disabled={busy}
        className={`rounded-full border-2 border-ink px-5 py-3 font-semibold hover:bg-ink hover:text-white disabled:opacity-60 ${className}`}
      >
        {busy ? "Picking a recipe..." : "Surprise me"}
      </button>
      {failed && (
        <span role="alert" className="text-sm text-chili">
          Could not pick a recipe. Try again.
        </span>
      )}
    </span>
  );
}
