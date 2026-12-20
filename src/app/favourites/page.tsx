import type { Metadata } from "next";
import FavouritesList from "@/components/FavouritesList";

export const metadata: Metadata = {
  title: "Favourites",
  description: "Recipes you saved on this device.",
};

export default function FavouritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">Your favourites</h1>
      <p className="mt-2 text-muted">Saved on this device only.</p>
      <div className="mt-6">
        <FavouritesList />
      </div>
    </div>
  );
}
