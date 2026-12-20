import Image from "next/image";
import Link from "next/link";
import RecipeGrid from "@/components/RecipeGrid";
import SurpriseButton from "@/components/SurpriseButton";
import { MEAL_TYPES, titleCase } from "@/lib/constants";
import { getTopRated } from "@/lib/recipes";

const mealStyles: Record<(typeof MEAL_TYPES)[number], string> = {
  breakfast: "bg-sun text-ink hover:brightness-95",
  lunch: "bg-sky text-white hover:brightness-110",
  dinner: "bg-leaf text-white hover:brightness-110",
  snack: "bg-chili text-white hover:brightness-110",
  dessert: "bg-leaf-deep text-white hover:brightness-125",
};

export default async function HomePage() {
  const top = await getTopRated(6);
  const [featured] = top;

  return (
    <>
      <section className="bg-sky">
        <div className="mx-auto grid max-w-[96rem] items-center gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Find tonight&rsquo;s dinner.
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/90">
              Igikoni means kitchen. Search by ingredient, browse by meal, and save the dishes you want to cook again.
            </p>
            <div className="mt-8 flex flex-wrap items-start gap-3">
              <Link href="/recipes" className="rounded-full bg-sun px-6 py-3 font-semibold text-ink hover:brightness-95">
                Browse all recipes
              </Link>
              <SurpriseButton className="border-white text-white hover:bg-white hover:text-sky" />
            </div>
          </div>

          {featured && (
            <Link href={`/recipes/${featured.id}`} className="group relative mx-auto block w-full max-w-sm" aria-label={`Open ${featured.name}`}>
              <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-white shadow-xl ring-4 ring-sun">
                <Image src={featured.image} alt={featured.name} fill priority sizes="(min-width: 768px) 384px, 80vw" className="object-cover" />
              </div>
              <span className="absolute -right-1 top-6 rotate-6 rounded-full bg-sun px-4 py-2 text-sm font-bold text-ink shadow-lg sm:right-0">
                {featured.rating.toFixed(1)} stars
              </span>
              <p className="mt-5 text-center font-display text-xl font-bold text-white">{featured.name}</p>
              <p className="text-center text-sm text-white/85">Top rated, ready in {featured.cookTimeMinutes} minutes</p>
            </Link>
          )}
        </div>
        <div className="flag-stripe" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-[96rem] px-4 pt-14 sm:px-8" aria-labelledby="meals-heading">
        <h2 id="meals-heading" className="font-display text-3xl font-bold text-leaf-deep">
          What are you cooking?
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {MEAL_TYPES.map((type) => (
            <li key={type}>
              <Link
                href={`/meals/${type}`}
                className={`flex h-24 items-center justify-center rounded-2xl px-4 text-center font-display text-xl font-bold shadow-sm ${mealStyles[type]}`}
              >
                {titleCase(type)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[96rem] px-4 py-14 sm:px-8" aria-labelledby="top-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="top-heading" className="font-display text-3xl font-bold text-leaf-deep">
            Top rated
          </h2>
          <Link href="/recipes" className="font-semibold text-sky underline underline-offset-4 hover:text-leaf-deep">
            See all recipes
          </Link>
        </div>
        <div className="mt-6">
          <RecipeGrid recipes={top} />
        </div>
      </section>
    </>
  );
}