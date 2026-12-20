import Image from "next/image";
import Link from "next/link";
import type { RecipeSummary } from "@/lib/types";
import DifficultyBadge from "./DifficultyBadge";
import FavouriteButton from "./FavouriteButton";
import StarRating from "./StarRating";

export default function RecipeCard({ recipe, priority = false }: { recipe: RecipeSummary; priority?: boolean }) {
  return (
    <article className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/10 transition-shadow focus-within:shadow-md hover:shadow-md">
      <Link href={`/recipes/${recipe.id}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <h3 className="font-display text-lg font-bold leading-snug">{recipe.name}</h3>
          <div className="flex flex-wrap items-center gap-2">
            <DifficultyBadge difficulty={recipe.difficulty} />
            <span className="rounded-full bg-sky-soft px-2.5 py-1 text-xs font-bold text-sky">{recipe.cuisine}</span>
          </div>
          <div className="mt-auto flex items-center justify-between pt-1 text-sm text-muted">
            <StarRating rating={recipe.rating} />
            <span>{recipe.cookTimeMinutes} min</span>
          </div>
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <FavouriteButton id={recipe.id} name={recipe.name} />
      </div>
    </article>
  );
}
