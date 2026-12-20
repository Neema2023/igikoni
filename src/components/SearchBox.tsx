"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Works without JavaScript (plain GET form to /recipes).
 * With JavaScript, router.push keeps navigation client-side and the server re-renders the page.
 */
export default function SearchBox({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);

  return (
    <form
      action="/recipes"
      method="get"
      role="search"
      className="flex w-full max-w-md gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? `/recipes?q=${encodeURIComponent(q)}` : "/recipes");
      }}
    >
      <label htmlFor="recipe-search" className="sr-only">
        Search recipes
      </label>
      <input
        id="recipe-search"
        name="q"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search recipes, like pasta or salad"
        className="min-w-0 flex-1 rounded-full border border-ink/25 bg-white px-4 py-2"
      />
      <button type="submit" className="rounded-full bg-leaf px-5 py-2 font-semibold text-white hover:bg-leaf-deep">
        Search
      </button>
    </form>
  );
}
