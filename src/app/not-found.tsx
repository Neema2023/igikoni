import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-chili">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">This page is not on the menu</h1>
      <p className="mt-3 text-muted">The address may be mistyped, or the page has moved.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-leaf px-5 py-3 font-semibold text-white hover:bg-leaf-deep">
        Go to the home page
      </Link>
    </div>
  );
}
