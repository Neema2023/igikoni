import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecipeGrid from "@/components/RecipeGrid";
import { decodeParam } from "@/lib/constants";
import { getByTag } from "@/lib/recipes";

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = decodeParam((await params).tag);
  return { title: `${tag} recipes`, description: `Recipes tagged ${tag} on Igikoni.` };
}

export default async function TagPage({ params }: Props) {
  const tag = decodeParam((await params).tag);
  const recipes = await getByTag(tag);
  if (recipes.length === 0) notFound();

  return (
    <div>
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">Tagged “{tag}”</h1>
      <p className="mt-2 text-muted">
        {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}
      </p>
      <div className="mt-6">
        <RecipeGrid recipes={recipes} />
      </div>
    </div>
  );
}
