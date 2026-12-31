import { NextResponse } from "next/server";
import { checkSpam } from "@/lib/spam";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    honeypot?: string;
    startedAt?: number;
    email?: string;
    message?: string;
    kind?: string;
  } | null;

  if (!body?.email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const spam = checkSpam({
    honeypot: body.honeypot,
    startedAt: body.startedAt,
    email: body.email,
    message: body.message,
  });
  if (!spam.ok) {
    return NextResponse.json({ error: spam.reason }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    stub: true,
    message:
      "Enquiry received in local preview. Connect this route to the studio inbox before launch.",
  });
}
