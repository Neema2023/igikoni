import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Pagination from "@/components/Pagination";
import RecipeGrid from "@/components/RecipeGrid";
import SearchBox from "@/components/SearchBox";
import SurpriseButton from "@/components/SurpriseButton";
import { getRecipes, PAGE_SIZE } from "@/lib/recipes";

type Props = { searchParams: Promise<{ q?: string; page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  return { title: q ? `Search: ${q}` : "All recipes" };
}

export default async function RecipesPage({ searchParams }: Props) {
  const { q: rawQ, page: rawPage } = await searchParams;
  const q = rawQ?.trim() || undefined;
  const page = Math.max(1, Number.parseInt(rawPage ?? "1", 10) || 1);

  const { items, total } = await getRecipes({ q, page });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (page > totalPages) notFound();

  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);

  return (
    <div>
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">{q ? `Results for “${q}”` : "All recipes"}</h1>

      <div className="mt-5 flex flex-wrap items-start gap-3">
        <SearchBox key={q ?? ""} defaultValue={q ?? ""} />
        <SurpriseButton className="px-4 py-2" />
      </div>

      <p className="mt-5 text-muted" aria-live="polite">
        {total === 0 ? "No recipes found" : `Showing ${from}–${to} of ${total}`}
      </p>

      <div className="mt-4">
        {items.length > 0 ? (
          <RecipeGrid recipes={items} />
        ) : (
          <div className="rounded-2xl bg-white p-8 ring-1 ring-ink/10">
            <p className="font-display text-xl font-semibold">Nothing matches “{q}”</p>
            <p className="mt-2 text-muted">Try a shorter word, or browse by meal type or tag.</p>
          </div>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} q={q} />
    </div>
  );
}
