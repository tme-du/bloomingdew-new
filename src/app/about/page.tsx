import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { FOUNDER } from "@/config/founder";
import { ABOUT_IMAGE } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  { title: "Handmade", body: "Every piece is made by hand, one at a time. No mass production, ever." },
  { title: "Intentional", body: "We only make what we believe in. Quality over quantity, always." },
  { title: "Made to Order", body: "Your piece is made for you, when you order it. Nothing sits in a warehouse." },
  { title: "Lasting", body: "Designed to be worn for years, not seasons. Timeless over trend." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#1A1208] px-[var(--gutter)] py-[clamp(4rem,10vw,7rem)] text-center">
        <h1 className="text-[clamp(2.2rem,5vw,4rem)] text-[#FAF7F4]">
          Made by hand.
          <br />
          Worn with love.
        </h1>
      </section>
      <section className="container-bd grid items-center gap-10 py-[var(--section-y)] md:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--secondary)]">
          {FOUNDER.portraitSrc ? (
            <Image src={FOUNDER.portraitSrc} alt={FOUNDER.portraitAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <Image src={ABOUT_IMAGE} alt="Bloomingdew handmade clothing" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          )}
        </div>
        <div>
          <p className="mb-3 text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">{FOUNDER.role}</p>
          <h2 className="mb-5 text-[clamp(1.6rem,3vw,2.2rem)]">{FOUNDER.name}</h2>
          <PlaceholderNote>{FOUNDER.shortBio}</PlaceholderNote>
          <p className="mt-6 text-[0.95rem] leading-[1.85] text-[#5C5450]">{FOUNDER.craftStory}</p>
          <ul className="mt-6 flex flex-col gap-2">
            {FOUNDER.makingNotes.map((note) => (
              <li key={note} className="text-[0.92rem] leading-[1.7] text-[#5C5450]">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[var(--secondary)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="mx-auto max-w-[960px]">
          <h2 className="mb-10 text-center text-[clamp(1.6rem,3vw,2.2rem)]">What we stand for</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title}>
                <h3 className="mb-2 text-[1.2rem]">{value.title}</h3>
                <p className="text-[0.95rem] leading-[1.8] text-[#5C5450]">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-[var(--gutter)] py-[var(--section-y)] text-center">
        <p className="mb-6 text-[1rem] text-[#5C5450]">Handcrafted clothing made with love. Every piece tells a story.</p>
        <Link href="/shop" className="btn-dark">
          Shop the collection.
        </Link>
      </section>
    </>
  );
}
