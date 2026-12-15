import { NextResponse } from "next/server";
import { searchCatalog } from "@/services/catalog";

export const dynamic = "force-static";

export async function GET() {
  const results = searchCatalog("", "all");
  return NextResponse.json(results);
}
