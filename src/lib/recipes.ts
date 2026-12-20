import "server-only";
import type { Paginated, Recipe, RecipeSummary } from "./types";

const BASE = "https://dummyjson.com/recipes";
const SUMMARY_FIELDS = "name,image,cuisine,difficulty,rating,cookTimeMinutes";
export const PAGE_SIZE = 12;

const TIMEOUT_MS = 20000;
const MAX_ATTEMPTS = 3;

/**

 */
async function request(url: string, revalidate: number): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        next: { revalidate },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.status < 500) return res;
      lastError = new Error(`Recipes API error (${res.status})`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < MAX_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Recipes API is unreachable");
}

async function get<T>(url: string, revalidate = 3600): Promise<T> {
  const res = await request(url, revalidate);
  if (!res.ok) throw new Error(`Recipes API error (${res.status})`);
  return res.json() as Promise<T>;
}

export async function getRecipes({
  q,
  page = 1,
}: { q?: string; page?: number } = {}): Promise<Paginated<RecipeSummary>> {
  const skip = (page - 1) * PAGE_SIZE;
  const url = q
    ? `${BASE}/search?q=${encodeURIComponent(q)}&limit=${PAGE_SIZE}&skip=${skip}&select=${SUMMARY_FIELDS}`
    : `${BASE}?limit=${PAGE_SIZE}&skip=${skip}&select=${SUMMARY_FIELDS}`;
  const data = await get<{ recipes: RecipeSummary[]; total: number }>(url);
  return { items: data.recipes, total: data.total, page, pageSize: PAGE_SIZE };
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  const res = await request(`${BASE}/${encodeURIComponent(id)}`, 3600);
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Recipes API error (${res.status})`);
  return res.json() as Promise<Recipe>;
}

/** Every recipe as a summary (the API has ~50). limit=0 means "all". */
export async function getAllRecipes(): Promise<RecipeSummary[]> {
  const data = await get<{ recipes: RecipeSummary[] }>(`${BASE}?limit=0&select=${SUMMARY_FIELDS}`);
  return data.recipes;
}

export async function getTopRated(count = 6): Promise<RecipeSummary[]> {
  const all = await getAllRecipes();
  return [...all].sort((a, b) => b.rating - a.rating).slice(0, count);
}

/** Ids only. Pass 0 for all of them. */
export async function getRecipeIds(limit = 0): Promise<number[]> {
  const data = await get<{ recipes: { id: number }[] }>(`${BASE}?limit=${limit}&select=id`);
  return data.recipes.map((r) => r.id);
}

export async function getRecipesByIds(ids: number[]): Promise<RecipeSummary[]> {
  const results = await Promise.all(ids.map((id) => getRecipe(String(id)).catch(() => null)));
  return results
    .filter((r): r is Recipe => r !== null)
    .map(({ id, name, image, cuisine, difficulty, rating, cookTimeMinutes }) => ({
      id,
      name,
      image,
      cuisine,
      difficulty,
      rating,
      cookTimeMinutes,
    }));
}

/** Same cuisine, different recipe. The delay lets you see streaming in action. */
export async function getSimilar(recipe: Recipe, count = 3, delayMs = 0): Promise<RecipeSummary[]> {
  if (delayMs > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
  const all = await getAllRecipes();
  return all.filter((r) => r.cuisine === recipe.cuisine && r.id !== recipe.id).slice(0, count);
}

export const getTags = () => get<string[]>(`${BASE}/tags`, 86400);

export const getByTag = (tag: string) =>
  get<{ recipes: RecipeSummary[] }>(`${BASE}/tag/${encodeURIComponent(tag)}`).then((d) => d.recipes);

export const getByMealType = (type: string) =>
  get<{ recipes: RecipeSummary[] }>(`${BASE}/meal-type/${encodeURIComponent(type)}`).then((d) => d.recipes);