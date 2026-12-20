import type { RecipeSummary } from "@/lib/types";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: RecipeSummary[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {recipes.map((recipe, i) => (
        <li key={recipe.id} className="flex">
          <RecipeCard recipe={recipe} priority={i < 3} />
        </li>
      ))}
    </ul>
  );
}
