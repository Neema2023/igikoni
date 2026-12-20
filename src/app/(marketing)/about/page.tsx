import type { Metadata } from "next";
import Link from "next/link";
import { MEAL_TYPES, titleCase } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: "Igikoni means kitchen. Find, search and save recipes for every meal.",
};

const features = [
  {
    title: "Search by ingredient",
    text: "Type pasta, chicken or salad and see matching recipes right away. The address updates, so you can share any search.",
    style: "bg-sun-soft ring-sun/60",
  },
  {
    title: "Browse by meal and tag",
    text: "Pick breakfast, lunch, dinner, a snack or dessert, or explore tags like vegetarian and Italian.",
    style: "bg-sky-soft ring-sky/30",
  },
  {
    title: "Save your favourites",
    text: "Tap the heart on any recipe. Your list stays on this device, so there is nothing to sign up for.",
    style: "bg-chili-soft ring-chili/30",
  },
  {
    title: "Cook for more people",
    text: "Change the number of servings on a recipe and see how much more you need of each ingredient.",
    style: "bg-mint ring-leaf/30",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-sky">
        <div className="mx-auto max-w-[96rem] px-4 py-14 sm:px-8 md:py-20">
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            A kitchen for everyone who loves to cook.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            Igikoni is the Kinyarwanda word for kitchen. We built this site to make it easy to find something good to
            cook, whether you have ten minutes or a whole afternoon.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/recipes" className="rounded-full bg-sun px-6 py-3 font-semibold text-ink hover:brightness-95">
              Browse all recipes
            </Link>
            <Link
              href="/favourites"
              className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-sky"
            >
              See your favourites
            </Link>
          </div>
        </div>
        <div className="flag-stripe" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-[96rem] px-4 py-14 sm:px-8" aria-labelledby="features-heading">
        <h2 id="features-heading" className="font-display text-3xl font-bold text-leaf-deep">
          What you can do here
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ title, text, style }) => (
            <li key={title} className={`rounded-2xl p-6 ring-1 ${style}`}>
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[96rem] px-4 pb-14 sm:px-8" aria-labelledby="know-heading">
        <div className="grid gap-10 rounded-3xl bg-white p-8 ring-1 ring-ink/10 md:grid-cols-2 md:p-12">
          <div>
            <h2 id="know-heading" className="font-display text-3xl font-bold text-leaf-deep">
              Good to know
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>
                Pages load fast because recipes are prepared on the server, and most of the site works even with
                JavaScript turned off.
              </p>
              <p>
                Recipe data comes from the free{" "}
                <a
                  className="font-semibold text-sky underline underline-offset-4 hover:text-leaf-deep"
                  href="https://dummyjson.com/docs/recipes"
                >
                  DummyJSON recipes API
                </a>
                . Igikoni is built with Next.js, TypeScript and Tailwind CSS.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold text-leaf-deep">Hungry for something specific?</h2>
            <p className="mt-5 text-lg leading-relaxed">Jump straight to a meal.</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {MEAL_TYPES.map((type) => (
                <li key={type}>
                  <Link
                    href={`/meals/${type}`}
                    className="block rounded-full bg-sun-soft px-5 py-2.5 font-semibold ring-1 ring-sun/60 hover:bg-sun"
                  >
                    {titleCase(type)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}