import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="prose-bd">
      <h1>Privacy Policy</h1>
      <p>Last updated: 30 November 2026</p>
      <p>
        This page explains, in plain terms, what information this website collects about you, what we use it for, and which companies handle it on our behalf. We collect what we need to make and deliver your order and to answer you when you write to us. We do not sell your information.
      </p>
      <h2>Who we are</h2>
      <p>
        Bloomingdew is a clothing studio based in Lagos, Nigeria. This policy covers www.bloomingdew.com. For anything about your information, email info@bloomingdew.com.
      </p>
      <h2>What we collect, and why</h2>
      <p>When you place an order we collect your name, email, phone number, delivery address, the pieces ordered, and payment reference so we can make, send and support your order.</p>
      <p>When you pay, your card or bank details are entered directly with our payment provider. They never reach our servers and we do not store them.</p>
      <p>When you send an enquiry we collect your name, email and message so we can reply, quote and make the piece.</p>
      <p>When you join the newsletter we keep your email address to tell you about new collections.</p>
      <h2>Cookies and storage on your device</h2>
      <p>This baseline store keeps your currency, bag and wishlist in your browser so they are still there when you come back.</p>
      <h2>Who handles your information for us</h2>
      <p>The live shop uses Supabase, Vercel, Square, Paystack, Resend, and courier partners DHL and GIG. This replica is a storefront baseline and does not yet send live orders to those services.</p>
      <h2>Your choices</h2>
      <p>Email info@bloomingdew.com if you would like a copy of your information or would like something removed.</p>
      <p>
        See also our <Link href="/terms">Terms</Link> and <Link href="/refund-policy">Refund, Return & Exchange Policy</Link>.
      </p>
    </article>
  );
}
