import { NextResponse } from "next/server";
import { FALLBACK_RATES, pickRates } from "@/lib/currency";

export async function GET() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      return NextResponse.json({ base: "USD", rates: FALLBACK_RATES, source: "fallback" });
    }
    const data = (await response.json()) as { rates?: Record<string, number> };
    return NextResponse.json({
      base: "USD",
      rates: pickRates(data.rates),
      source: "live",
    });
  } catch {
    return NextResponse.json({ base: "USD", rates: FALLBACK_RATES, source: "fallback" });
  }
}
