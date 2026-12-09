import { getStock } from "@/lib/db/inventory";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getStock(), {
    headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" },
  });
}
