import { NextResponse } from "next/server";

const recent = new Map<string, { email: string; itemCount: number; at: number }>();

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    itemCount?: number;
  } | null;

  if (!body?.email || !body.email.includes("@")) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  recent.set(body.email.toLowerCase(), {
    email: body.email,
    itemCount: body.itemCount ?? 0,
    at: Date.now(),
  });

  return NextResponse.json({
    ok: true,
    stub: true,
    message:
      "Abandoned checkout captured locally. Wire this route to email before launch. No message is sent yet.",
  });
}
