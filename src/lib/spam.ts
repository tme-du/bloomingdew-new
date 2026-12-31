export type SpamCheckInput = {
  honeypot?: string;
  startedAt?: number;
  email?: string;
  message?: string;
};

export function checkSpam(input: SpamCheckInput): { ok: true } | { ok: false; reason: string } {
  if (input.honeypot && input.honeypot.trim()) {
    return { ok: false, reason: "Rejected." };
  }
  if (typeof input.startedAt === "number") {
    const elapsed = Date.now() - input.startedAt;
    if (elapsed < 2500) {
      return { ok: false, reason: "Please wait a moment and try again." };
    }
    if (elapsed > 1000 * 60 * 60 * 6) {
      return { ok: false, reason: "This form expired. Refresh the page and try again." };
    }
  }
  const message = (input.message ?? "").trim();
  if (message && /^(.)\1{12,}$/.test(message.replace(/\s/g, ""))) {
    return { ok: false, reason: "Please add a little more detail." };
  }
  if (message && message.length > 0 && message.length < 12) {
    return { ok: false, reason: "Please add a little more detail." };
  }
  return { ok: true };
}
