import Link from "next/link";
import NavLinks from "./NavLinks";

export default function SiteHeader() {
  return (
    <header className="bg-white shadow-[0_1px_0_rgba(20,35,27,0.08)]">
      <div className="flag-stripe" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-leaf-deep">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-sun text-lg" aria-hidden="true">
            🍲
          </span>
          Igikoni
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
