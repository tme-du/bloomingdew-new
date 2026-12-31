import type { Metadata } from "next";
import Link from "next/link";
import { SizeGuideTable } from "@/components/product/SizeGuideTable";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { SIZE_EXCHANGE } from "@/config/media";
import { SHIPPING_PLACEHOLDER_NOTICE, shippingSummaryLines } from "@/lib/shipping";

export const metadata: Metadata = { title: "Order Guide" };

export default function OrderGuidePage() {
  return (
    <article className="prose-bd">
      <h1>Order Guide</h1>
      <p>Everything you need to know before placing your order — sizing, timelines, shipping, and returns.</p>
      <h2>Size Guide</h2>
      <p>
        All our pieces are designed with a relaxed, inclusive fit. We recommend measuring yourself and comparing to the chart below. Measurements are in inches. If you&apos;re between sizes, size up — or reach out for a custom fit.
      </p>
      <div className="overflow-x-auto">
        <SizeGuideTable />
      </div>
      <p>
        Ready-to-order sizes on each product page are 12–18. Sizes 8–20 are listed on this chart; 8, 10, and 20 still need confirmed measurements.{" "}
        <Link href="/custom">Made for You</Link> covers made-to-order and fully custom pieces.
      </p>
      <h2>How to Order</h2>
      <ol className="mt-3 list-decimal pl-5 text-[0.95rem] leading-[1.85] text-[#5C5450]">
        <li>Browse the shop and select your piece, size, and quantity.</li>
        <li>Add to bag and proceed to checkout. Shipping is priced before you pay.</li>
        <li>These pieces are made to order. Please allow the lead time on the product page, then dispatch.</li>
        <li>Once dispatched, you&apos;ll receive tracking — international orders travel with DHL, and orders within Nigeria with GIG.</li>
      </ol>
      <h2>Shipping</h2>
      {shippingSummaryLines().map((line) => (
        <p key={line}>{line}</p>
      ))}
      <PlaceholderNote>{SHIPPING_PLACEHOLDER_NOTICE}</PlaceholderNote>
      <h2>Returns & Exchanges</h2>
      <p>
        All Bloomingdew purchases are final sale and are not eligible for return or exchange — this includes sale, promotional and discounted items, as well as all bespoke and made-to-measure pieces.
      </p>
      {!SIZE_EXCHANGE.decided ? <PlaceholderNote>{SIZE_EXCHANGE.note}</PlaceholderNote> : null}
      <p>
        If your item arrives incorrect, damaged in transit, or with a confirmed manufacturing defect, please contact us within 48 hours of delivery with your order number and clear photographs. Once verified, we&apos;ll determine the appropriate resolution.
      </p>
      <p>
        Please don&apos;t send anything back before contacting us — unauthorized returns may not be accepted. Read the full{" "}
        <Link href="/refund-policy">Refund, Return & Exchange Policy</Link>.
      </p>
    </article>
  );
}
