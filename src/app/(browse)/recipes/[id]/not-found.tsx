import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="rounded-2xl bg-white p-8 ring-1 ring-ink/10">
      <h1 className="font-display text-2xl font-bold">This recipe doesn&rsquo;t exist</h1>
      <p className="mt-2 text-muted">It may have been removed, or the link is wrong.</p>
      <Link href="/recipes" className="mt-5 inline-block rounded-full bg-leaf px-5 py-3 font-semibold text-white hover:bg-leaf-deep">
        Back to all recipes
      </Link>
    </div>
  );
}
