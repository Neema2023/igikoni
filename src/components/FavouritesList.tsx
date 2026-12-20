"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FAVOURITES_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/lib/useLocalStorage";
import type { RecipeSummary } from "@/lib/types";
import RecipeGrid from "./RecipeGrid";
import RecipeGridSkeleton from "./RecipeGridSkeleton";

/**
 * Favourites live in localStorage, which the server cannot read.
 * So this client component reads the ids, then asks our Route Handler
 * (/api/recipes?ids=1,2,3) for the summaries.
 */
export default function FavouritesList() {
  const [ids, , ready] = useLocalStorage<number[]>(FAVOURITES_KEY, []);
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const key = ids.join(",");

  useEffect(() => {
    if (!ready) return;
    if (ids.length === 0) {
      setRecipes([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    fetch(`/api/recipes?ids=${key}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json() as Promise<{ recipes: RecipeSummary[] }>;
      })
      .then((data) => {
        setRecipes(data.recipes);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(true);
        setLoading(false);
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, key]);

  if (!ready || loading) return <RecipeGridSkeleton count={Math.min(Math.max(ids.length, 3), 6)} />;

  if (error) {
    return (
      <p role="alert" className="rounded-2xl bg-white p-6 ring-1 ring-chili/40">
        We could not load your favourites. Check your connection and refresh the page.
      </p>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 ring-1 ring-ink/10">
        <p className="font-display text-xl font-semibold">No favourites yet</p>
        <p className="mt-2 text-muted">Tap the heart on any recipe and it will show up here.</p>
        <Link href="/recipes" className="mt-4 inline-block rounded-full bg-leaf px-4 py-2 font-semibold text-white hover:bg-leaf-deep">
          Browse recipes
        </Link>
      </div>
    );
  }

  return <RecipeGrid recipes={recipes} />;
}
