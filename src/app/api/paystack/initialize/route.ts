import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    amountUsd?: number;
    payment?: string;
  } | null;

  const secret = process.env.PAYSTACK_SECRET_KEY;
  const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
  const square = process.env.SQUARE_ACCESS_TOKEN;
  const reference = `BD-${Date.now()}`;

  if (!body?.email || !body.amountUsd) {
    return NextResponse.json({ error: "Missing checkout details." }, { status: 400 });
  }

  if (body.payment === "square" && !square) {
    return NextResponse.json({
      stub: true,
      configured: false,
      reference,
      message:
        "Square is not configured yet. This preview recorded a stub order so checkout can be reviewed. Add SQUARE_ACCESS_TOKEN to take live Square payments.",
    });
  }

  if (!secret || !publicKey) {
    return NextResponse.json({
      stub: true,
      configured: false,
      reference,
      message:
        "Paystack is not configured yet. This preview recorded a stub order so checkout can be reviewed. Add PAYSTACK_SECRET_KEY and NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY to take live payments.",
    });
  }

  return NextResponse.json({
    stub: true,
    configured: true,
    reference,
    message:
      "Payment keys are present. Live charge initialization still needs to be wired before a real low-value test order.",
  });
}
