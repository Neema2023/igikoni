import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DifficultyBadge from "@/components/DifficultyBadge";
import FavouriteButton from "@/components/FavouriteButton";
import RecipeGridSkeleton from "@/components/RecipeGridSkeleton";
import ServingsCalculator from "@/components/ServingsCalculator";
import SimilarRecipes from "@/components/SimilarRecipes";
import StarRating from "@/components/StarRating";
import { getRecipe, getRecipeIds } from "@/lib/recipes";

type Props = { params: Promise<{ id: string }> };

// Pre-render the first 30 recipes at build time (SSG). Others render on demand.
export async function generateStaticParams() {
  const ids = await getRecipeIds(30);
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) return { title: "Recipe not found" };

  const description = `A ${recipe.difficulty.toLowerCase()} ${recipe.cuisine} recipe ready in ${
    recipe.prepTimeMinutes + recipe.cookTimeMinutes
  } minutes`;

  return {
    title: recipe.name,
    description,
    openGraph: {
      title: recipe.name,
      description,
      type: "article",
      images: [{ url: recipe.image, alt: recipe.name }],
    },
    twitter: { card: "summary_large_image", title: recipe.name, description, images: [recipe.image] },
  };
}

export default async function RecipePage({ params }: Props) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) notFound();

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <article>
      <Link href="/recipes" className="text-sm font-semibold text-sky underline underline-offset-4">
        Back to all recipes
      </Link>

      <header className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist shadow-md">
          <Image src={recipe.image} alt={recipe.name} fill priority sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-leaf-deep">{recipe.name}</h1>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-sun-soft p-3">
              <dt className="text-muted">Rating</dt>
              <dd className="mt-1">
                <StarRating rating={recipe.rating} />
              </dd>
            </div>
            <div className="rounded-2xl bg-sky-soft p-3">
              <dt className="text-muted">Total time</dt>
              <dd className="mt-1 font-bold">{totalTime} min</dd>
              <dd className="text-xs text-muted">
                {recipe.prepTimeMinutes} prep, {recipe.cookTimeMinutes} cook
              </dd>
            </div>
            <div className="rounded-2xl bg-mint p-3">
              <dt className="text-muted">Difficulty</dt>
              <dd className="mt-1">
                <DifficultyBadge difficulty={recipe.difficulty} />
              </dd>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/10">
              <dt className="text-muted">Cuisine</dt>
              <dd className="mt-1 font-bold">{recipe.cuisine}</dd>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/10">
              <dt className="text-muted">Calories</dt>
              <dd className="mt-1 font-bold">{recipe.caloriesPerServing} per serving</dd>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/10">
              <dt className="text-muted">Meal</dt>
              <dd className="mt-1 font-bold">{recipe.mealType.join(", ")}</dd>
            </div>
          </dl>
          <div>
            <FavouriteButton id={recipe.id} name={recipe.name} variant="pill" />
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ServingsCalculator ingredients={recipe.ingredients} baseServings={recipe.servings} />

        <section aria-labelledby="instructions-heading">
          <h2 id="instructions-heading" className="text-leaf-deep font-display text-2xl font-bold">
            Instructions
          </h2>
          <ol className="mt-4 space-y-4">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky text-sm font-bold text-white" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="leading-relaxed">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="mt-12" aria-labelledby="tags-heading">
        <h2 id="tags-heading" className="text-leaf-deep font-display text-xl font-bold">
          Tags
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${encodeURIComponent(tag)}`} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium ring-1 ring-ink/15 hover:bg-sky hover:text-white hover:ring-sky">
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Suspense
        fallback={
          <div className="mt-14" role="status" aria-label="Loading similar recipes">
            <div className="skeleton h-8 w-56 rounded" />
            <div className="mt-5">
              <RecipeGridSkeleton count={3} />
            </div>
          </div>
        }
      >
        <SimilarRecipes recipe={recipe} />
      </Suspense>
    </article>
  );
}
