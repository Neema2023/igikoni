"use client";

import { useState } from "react";

type Props = { ingredients: string[]; baseServings: number };

function formatMultiplier(m: number) {
  return Number.isInteger(m) ? String(m) : m.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

export default function ServingsCalculator({ ingredients, baseServings }: Props) {
  const [servings, setServings] = useState(baseServings);
  const multiplier = servings / baseServings;
  const btn = "grid h-9 w-9 place-items-center rounded-full border border-ink/25 bg-white text-lg font-bold hover:bg-mist disabled:opacity-40";

  return (
    <section aria-labelledby="ingredients-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="ingredients-heading" className="text-leaf-deep font-display text-2xl font-bold">
          Ingredients
        </h2>
        <div className="flex items-center gap-3" role="group" aria-label="Servings">
          <button type="button" className={btn} onClick={() => setServings((s) => Math.max(1, s - 1))} disabled={servings <= 1} aria-label="Fewer servings">
            -
          </button>
          <span className="min-w-20 text-center text-sm font-semibold" aria-live="polite">
            {servings} {servings === 1 ? "serving" : "servings"}
          </span>
          <button type="button" className={btn} onClick={() => setServings((s) => Math.min(24, s + 1))} disabled={servings >= 24} aria-label="More servings">
            +
          </button>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-2 text-sm text-muted">
        Ingredients for {servings} {servings === 1 ? "serving" : "servings"}
        <span className="rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-ink">×{formatMultiplier(multiplier)}</span>
      </p>

      <ul className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/10">
        {ingredients.map((item, i) => (
          <li key={`${item}-${i}`} className="flex items-center justify-between gap-3 px-4 py-3">
            <span>{item}</span>
            {multiplier !== 1 && <span className="shrink-0 text-sm font-semibold text-leaf">×{formatMultiplier(multiplier)}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
