import { getSimilar } from "@/lib/recipes";
import type { Recipe } from "@/lib/types";
import RecipeGrid from "./RecipeGrid";

/** Async Server Component. Wrapped in <Suspense> by the page so it streams in late (1.5s artificial delay). */
export default async function SimilarRecipes({ recipe }: { recipe: Recipe }) {
  const similar = await getSimilar(recipe, 3, 1500);
  if (similar.length === 0) return null;

  return (
    <section aria-labelledby="similar-heading" className="mt-14">
      <h2 id="similar-heading" className="text-leaf-deep font-display text-2xl font-bold">
        More {recipe.cuisine} recipes
      </h2>
      <div className="mt-5">
        <RecipeGrid recipes={similar} />
      </div>
    </section>
  );
}
