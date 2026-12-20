import type { MetadataRoute } from "next";
import { MEAL_TYPES, SITE_URL } from "@/lib/constants";
import { getRecipeIds } from "@/lib/recipes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ids = await getRecipeIds(0);
  const now = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified: now },
    { url: `${SITE_URL}/recipes`, lastModified: now },
    { url: `${SITE_URL}/about`, lastModified: now },
    ...MEAL_TYPES.map((type) => ({ url: `${SITE_URL}/meals/${type}`, lastModified: now })),
    ...ids.map((id) => ({ url: `${SITE_URL}/recipes/${id}`, lastModified: now })),
  ];
}
