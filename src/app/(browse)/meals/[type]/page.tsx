import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecipeGrid from "@/components/RecipeGrid";
import { decodeParam, MEAL_TYPES, titleCase } from "@/lib/constants";
import { getByMealType } from "@/lib/recipes";

type Props = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return MEAL_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const type = decodeParam((await params).type);
  return { title: `${titleCase(type)} recipes`, description: `Ideas for ${type} on Igikoni.` };
}

export default async function MealPage({ params }: Props) {
  const type = decodeParam((await params).type);
  const recipes = await getByMealType(type);
  if (recipes.length === 0) notFound();

  return (
    <div>
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">{titleCase(type)}</h1>
      <p className="mt-2 text-muted">
        {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}
      </p>
      <div className="mt-6">
        <RecipeGrid recipes={recipes} />
      </div>
    </div>
  );
}
