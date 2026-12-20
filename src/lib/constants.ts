export const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack", "dessert"] as const;
export const FAVOURITES_KEY = "igikoni:favourites";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://igikoni.vercel.app";

/** Route params can arrive percent-encoded; decode safely. */
export function decodeParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function titleCase(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
