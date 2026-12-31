import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="prose-bd">
      <h1>Terms</h1>
      <p>Last updated: 30 November 2026</p>
      <p>
        These terms apply when you use www.bloomingdew.com and when you order from us. They sit alongside our{" "}
        <Link href="/refund-policy">Refund, Return & Exchange Policy</Link> and our <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <h2>1. About us</h2>
      <p>Bloomingdew is a clothing studio in Lagos, Nigeria. Our pieces are made by hand. You can reach us at info@bloomingdew.com or through the contact page.</p>
      <h2>2. Our pieces</h2>
      <p>We photograph and describe every piece as accurately as we can. Because each one is handmade, small variations in colour, finish and measurement are normal. Ready-to-wear pieces are offered in sizes 12–18.</p>
      <h2>3. Made to order and custom pieces</h2>
      <p>Sizes outside 12–18 are made to order, at an additional cost over the shop price. Pieces made to your own measurements, and fully custom designs, begin with an enquiry.</p>
      <h2>4. Prices and currency</h2>
      <p>Our prices are set in US dollars. For convenience the site can show prices in other currencies, converted at a rate we update periodically and rounded.</p>
      <h2>5. Ordering and payment</h2>
      <p>Your order is placed when your payment is taken. Payments on the live shop are processed by Square and Paystack. This baseline includes a Paystack stub ready for environment variables.</p>
      <h2>6. Delivery</h2>
      <p>We deliver within Nigeria and internationally using courier partners, and send tracking details when your order is dispatched.</p>
      <h2>7. Returns and refunds</h2>
      <p>All purchases are final sale. If your order arrives incorrect, damaged in transit or with a manufacturing defect, contact us within 48 hours of delivery.</p>
      <h2>8. Your account</h2>
      <p>You can order without an account. If you create one, keep your password to yourself.</p>
      <h2>9. Using this website</h2>
      <p>The photographs, designs and text on this site belong to Bloomingdew. Please do not copy them for commercial use without asking.</p>
      <h2>10. Changes</h2>
      <p>We may update these terms from time to time. The version on this page when you place an order is the one that applies to that order.</p>
    </article>
  );
}
