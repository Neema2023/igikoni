import { NextResponse } from "next/server";
import { getRecipeIds } from "@/lib/recipes";

export const dynamic = "force-dynamic";

/** GET /api/recipes/random returns { id } of a random recipe (used by "Surprise me"). */
export async function GET() {
  try {
    const ids = await getRecipeIds(0);
    const id = ids[Math.floor(Math.random() * ids.length)];
    return NextResponse.json({ id });
  } catch {
    return NextResponse.json({ error: "Could not pick a recipe" }, { status: 502 });
  }
}
