import Link from "next/link";
import { MEAL_TYPES, titleCase } from "@/lib/constants";

const explore = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "All recipes" },
  { href: "/about", label: "About" },
  { href: "/favourites", label: "Favourites" },
];

const linkClass = "text-white/80 hover:text-sun hover:underline underline-offset-4";

export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-leaf-deep text-white">
      <div className="flag-stripe" aria-hidden="true" />

      <div className="mx-auto grid max-w-[96rem] gap-10 px-4 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-3xl font-extrabold">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-2xl" aria-hidden="true">
              🍲
            </span>
            Igikoni
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-white/80">
            Igikoni means kitchen. Find something to cook tonight, search by ingredient, and keep your favourite
            dishes in one place.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="font-display text-lg font-bold text-sun">Explore</h2>
          <ul className="mt-4 space-y-3">
            {explore.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Meal types">
          <h2 className="font-display text-lg font-bold text-sun">Cook by meal</h2>
          <ul className="mt-4 space-y-3">
            {MEAL_TYPES.map((type) => (
              <li key={type}>
                <Link href={`/meals/${type}`} className={linkClass}>
                  {titleCase(type)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[96rem] flex-col gap-2 px-4 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>&copy; {new Date().getFullYear()} Igikoni. All rights reserved.</p>
          <p>
            Recipe data from{" "}
            <a
              href="https://dummyjson.com/docs/recipes"
              className="font-semibold text-sun underline underline-offset-2"
            >
              DummyJSON
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}