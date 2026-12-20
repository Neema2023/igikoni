"use client";

import { FAVOURITES_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/lib/useLocalStorage";

type Props = { id: number; name: string; variant?: "icon" | "pill" };

export default function FavouriteButton({ id, name, variant = "icon" }: Props) {
  const [favourites, setFavourites, ready] = useLocalStorage<number[]>(FAVOURITES_KEY, []);
  const saved = ready && favourites.includes(id);

  const toggle = () =>
    setFavourites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const heart = (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${saved ? "fill-chili stroke-chili" : "fill-none stroke-current"}`} strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.5-9.1C1.1 8.6 3 5 6.5 5c2 0 3.6 1.1 5.5 3.3C13.9 6.1 15.5 5 17.5 5 21 5 22.9 8.6 21.5 11.9 19.5 16.4 12 21 12 21z" />
    </svg>
  );

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={saved}
        className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-4 py-2 text-sm font-semibold hover:border-chili"
      >
        {heart}
        {saved ? "Saved to favourites" : "Save to favourites"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink shadow hover:text-chili"
    >
      {heart}
    </button>
  );
}
