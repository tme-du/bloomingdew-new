import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container-bd py-[clamp(3rem,7vw,5rem)] pb-[var(--section-y)]">
      <p className="mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">We&apos;d love to hear from you</p>
      <h1 className="mb-4 text-[clamp(2rem,4vw,3rem)]">Get in Touch</h1>
      <p className="mb-12 max-w-xl text-[0.95rem] leading-[1.8] text-[#5C5450]">
        Questions about an order, a custom piece, or just want to say hello — we&apos;re here.
      </p>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-[1.3rem]">Contact Information</h2>
          <dl className="flex flex-col gap-5 text-[0.95rem]">
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--muted)]">Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`} className="border-b border-[var(--accent)]">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--muted)]">WhatsApp</dt>
              <dd>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="border-b border-[var(--accent)]">
                  Message us on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--muted)]">Instagram</dt>
              <dd>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="border-b border-[var(--accent)]">
                  {SITE.instagramHandle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="mb-6 text-[1.3rem]">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
