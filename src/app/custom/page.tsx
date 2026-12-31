import type { Metadata } from "next";
import { CustomEnquiryForm } from "@/components/custom/CustomEnquiryForm";

export const metadata: Metadata = { title: "Made for You" };

const STEPS = [
  {
    n: "01",
    title: "Tell us your vision",
    body: "Fill in the enquiry form below with your ideas — the occasion, the silhouette, fabrics you love, anything that inspires you.",
  },
  {
    n: "02",
    title: "We connect",
    body: "We'll be in touch to discuss your vision in detail, talk through options and agree on a direction.",
  },
  {
    n: "03",
    title: "Your piece is made",
    body: "Once we've agreed on everything, your garment is handmade from scratch. Please allow 7–10 days for production and delivery.",
  },
  {
    n: "04",
    title: "Delivered to you",
    body: "Your finished piece is carefully packaged and sent directly to your door — made for you, no one else.",
  },
];

export default function CustomPage() {
  return (
    <>
      <section className="bg-[#1A1208] px-[var(--gutter)] py-[clamp(4rem,10vw,7rem)] text-center">
        <h1 className="text-[clamp(2.2rem,5vw,4rem)] text-[#FAF7F4]">
          Something made
          <br />
          just for you.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-[1.8] text-[var(--muted)]">
          Can&apos;t find exactly what you&apos;re looking for? We create custom pieces tailored to your measurements, style, and occasion.
        </p>
      </section>
      <section className="container-bd py-[var(--section-y)]">
        <h2 className="mb-10 text-center text-[clamp(1.6rem,3vw,2.2rem)]">How it works</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {STEPS.map((step) => (
            <div key={step.n}>
              <p className="mb-2 text-[0.75rem] tracking-[0.2em] text-[var(--accent)]">{step.n}</p>
              <h3 className="mb-2 text-[1.2rem]">{step.title}</h3>
              <p className="text-[0.95rem] leading-[1.8] text-[#5C5450]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[var(--secondary)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="mx-auto max-w-[720px]">
          <h2 className="mb-8 text-center text-[clamp(1.6rem,3vw,2.2rem)]">Custom Enquiry</h2>
          <CustomEnquiryForm />
        </div>
      </section>
    </>
  );
}
