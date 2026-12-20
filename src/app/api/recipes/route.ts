import { NextResponse, type NextRequest } from "next/server";
import { getRecipesByIds } from "@/lib/recipes";

/** GET /api/recipes?ids=1,2,3 returns summaries for those ids (used by /favourites). */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("ids") ?? "";
  const ids = [...new Set(raw.split(",").map((s) => Number.parseInt(s, 10)))]
    .filter((n) => Number.isInteger(n) && n > 0)
    .slice(0, 50);

  if (ids.length === 0) return NextResponse.json({ recipes: [] });

  try {
    const recipes = await getRecipesByIds(ids);
    return NextResponse.json({ recipes });
  } catch {
    return NextResponse.json({ error: "Could not load recipes" }, { status: 502 });
  }
}
