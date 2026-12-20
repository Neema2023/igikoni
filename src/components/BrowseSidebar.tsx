import Link from "next/link";
import { MEAL_TYPES, titleCase } from "@/lib/constants";
import { getTags } from "@/lib/recipes";

const mealChip =
  "flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-left font-semibold text-ink ring-1 ring-ink/10 hover:bg-sun-soft hover:ring-sun";
const tagChip =
  "block rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-ink/15 hover:bg-sky hover:text-white hover:ring-sky";

/** Async Server Component rendered inside the (browse) layout. */
export default async function BrowseSidebar() {
  let tags: string[] = [];
  try {
    tags = await getTags();
  } catch {
    // The sidebar is a nicety: if tags fail, the page itself still works.
  }

  return (
    <aside aria-label="Browse by meal type and tag" className="mb-10 space-y-10 lg:sticky lg:top-6 lg:mb-0 lg:self-start">
      <div>
        <h2 className="mb-4 text-left font-display text-xl font-bold text-leaf-deep">Meal types</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {MEAL_TYPES.map((type) => (
            <li key={type}>
              <Link href={`/meals/${type}`} className={mealChip}>
                <span className="h-3 w-3 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                {titleCase(type)}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {tags.length > 0 && (
        <div>
          <h2 className="mb-4 text-left font-display text-xl font-bold text-leaf-deep">Tags</h2>
          <ul className="flex max-h-48 flex-wrap justify-start gap-3 overflow-y-auto p-1 lg:max-h-[45vh]">
            {tags.map((tag) => (
              <li key={tag}>
                <Link href={`/tags/${encodeURIComponent(tag)}`} className={tagChip}>
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}