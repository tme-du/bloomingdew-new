import Image from "next/image";
import Link from "next/link";
import { ProductRail } from "@/components/shop/ProductRail";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { FOUNDER } from "@/config/founder";
import { HOMEPAGE_VIDEO } from "@/config/media";
import {
  HERO_IMAGE,
  SADE_COLLECTION_IDS,
  SADE_COLLECTION_IMAGE,
  SITE,
  ZARIA_COLLECTION_IDS,
  ZARIA_COLLECTION_IMAGE,
} from "@/data/site";
import { getNewInProducts, getProductsByIds } from "@/lib/catalog";

export default function HomePage() {
  const zaria = getProductsByIds(ZARIA_COLLECTION_IDS);
  const sade = getProductsByIds(SADE_COLLECTION_IDS);
  const newIn = getNewInProducts().slice(0, 8);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
          email: SITE.email,
          description: SITE.description,
        }}
      />
      <section className="hero-section relative bg-[#1A1208]">
        <div className="hero-copy">
          <p className="mb-6 text-[0.72rem] uppercase tracking-[0.3em] text-[var(--accent)]">
            Bloomingdew — Zaria & Sade
          </p>
          <h1 className="mb-6 text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.01em] text-[#FAF7F4]">
            Wear the
            <br />
            <em className="italic text-[var(--accent)]">feeling.</em>
          </h1>
          <p className="mb-10 max-w-[380px] text-[1rem] leading-[1.8] text-[var(--muted)]">
            Two handcrafted bubu silhouettes, photographed in every studio colour. Zaria in metallic brocade, Sade in liquid organza.
          </p>
          <Link href="/shop" className="btn-accent self-start">
            Shop every colour
          </Link>
        </div>
        <div className="hero-media bg-[linear-gradient(160deg,#3D2B1F_0%,#1A1208_60%,#2C1A0E_100%)]">
          <Image
            src={HERO_IMAGE}
            alt="Zaria Bubu in gold"
            fill
            priority
            sizes="(max-width: 699px) 100vw, 50vw"
            className="object-cover object-top"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] z-[1] border border-[#C9A88240]" />
          <div aria-hidden="true" className="hero-blend" />
        </div>
      </section>

      <div
        role="note"
        aria-label="Zaria Bubu · Sade Bubu · Handmade in Nigeria · Made to Order"
        className="overflow-hidden whitespace-nowrap bg-[var(--accent)] py-[0.85rem]"
      >
        <div className="marquee-track" aria-hidden="true">
          {Array.from({ length: 2 }).map((_, index) => (
            <span
              key={index}
              className="inline-block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-[#1A1208]"
            >
              Zaria Bubu · Sade Bubu · Handmade in Nigeria · Made to Order · Zaria Bubu · Sade Bubu · Handmade in Nigeria · Made to Order ·{" "}
            </span>
          ))}
        </div>
      </div>

      <section className="bg-[var(--bg)] pt-[var(--section-y)]" aria-labelledby="motion-heading">
        <div className="container-bd grid items-center gap-8 md:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden bg-[var(--secondary)]">
            <video
              className="h-full w-full object-cover"
              src={HOMEPAGE_VIDEO.src}
              poster={HOMEPAGE_VIDEO.poster}
              muted
              loop
              playsInline
              autoPlay
              controls
              preload="metadata"
              aria-label={HOMEPAGE_VIDEO.label}
            />
          </div>
          <div>
            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">In motion</p>
            <h2 id="motion-heading" className="mb-4 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1]">
              See the cloth move.
            </h2>
            <p className="mb-6 text-[0.95rem] leading-[1.8] text-[#5C5450]">
              Sade studio footage plays here until a dedicated homepage film is shot.
            </p>
            <PlaceholderNote>{HOMEPAGE_VIDEO.reshootNote}</PlaceholderNote>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] pt-[var(--section-y)]" aria-labelledby="collections-heading">
        <div className="container-bd pb-8">
          <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">Two collections</p>
          <h2 id="collections-heading" className="text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1]">
            Shop by silhouette
          </h2>
        </div>
        <div className="container-bd grid gap-6 md:grid-cols-2">
          <Link href="/shop?category=zaria-bubu" className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--secondary)]">
              <Image
                src={ZARIA_COLLECTION_IMAGE}
                alt="Zaria Bubu in red"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="pt-4">
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">15 colours</p>
              <h3 className="mt-1 text-[1.5rem]">Zaria Bubu</h3>
            </div>
          </Link>
          <Link href="/shop?category=sade-bubu" className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--secondary)]">
              <Image
                src={SADE_COLLECTION_IMAGE}
                alt="Sade Bubu in emerald and espresso"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="pt-4">
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">5 colours</p>
              <h3 className="mt-1 text-[1.5rem]">Sade Bubu</h3>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-[var(--bg)] pt-[var(--section-y)]" aria-labelledby="new-in-heading">
        <div className="container-bd flex items-end justify-between gap-4 pb-8">
          <div>
            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">Just arrived</p>
            <h2 id="new-in-heading" className="text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1]">
              New In
            </h2>
          </div>
          <Link href="/shop?category=new-in" className="tap shrink-0 text-[0.75rem] uppercase tracking-[0.15em] underline underline-offset-[5px]">
            View All
          </Link>
        </div>
        <ProductRail products={newIn} />
      </section>

      <section className="bg-[var(--bg)] pt-[var(--section-y)]" aria-labelledby="zaria-heading">
        <div className="container-bd flex items-end justify-between gap-4 pb-8">
          <div>
            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">15 colours</p>
            <h2 id="zaria-heading" className="text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1]">
              Zaria Bubu
            </h2>
          </div>
          <Link href="/shop?category=zaria-bubu" className="tap shrink-0 text-[0.75rem] uppercase tracking-[0.15em] underline underline-offset-[5px]">
            View All
          </Link>
        </div>
        <ProductRail products={zaria} />
      </section>

      <section className="bg-[var(--bg)] pt-[var(--section-y)]" aria-labelledby="sade-heading">
        <div className="container-bd flex items-end justify-between gap-4 pb-8">
          <div>
            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">5 colours</p>
            <h2 id="sade-heading" className="text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1]">
              Sade Bubu
            </h2>
          </div>
          <Link href="/shop?category=sade-bubu" className="tap shrink-0 text-[0.75rem] uppercase tracking-[0.15em] underline underline-offset-[5px]">
            View All
          </Link>
        </div>
        <ProductRail products={sade} />
      </section>

      <section className="mt-[var(--section-y)] bg-[#1A1208] px-[var(--gutter)] py-[var(--section-y)] text-center">
        <div className="mx-auto max-w-[560px]">
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">Made for You</p>
          <h2 className="mb-6 text-[clamp(2rem,3.5vw,3.2rem)] leading-[1.15] text-[#FAF7F4]">
            Made for you, <em className="text-[var(--accent)]">exactly.</em>
          </h2>
          <p className="mb-10 text-[0.95rem] leading-[1.8] text-[var(--muted)]">
            Need a size we don&apos;t stock, or a piece imagined entirely from scratch? Either way, we&apos;ll make it yours.
          </p>
          <Link
            href="/custom"
            className="inline-flex min-h-[52px] items-center border border-[var(--accent)] px-9 text-[0.78rem] uppercase tracking-[0.18em] text-[var(--accent)]"
          >
            Explore Made for You
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--secondary)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="relative mx-auto max-w-[720px] text-center">
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--muted)]">The maker</p>
          <h2 className="mb-3 text-[clamp(1.8rem,4vw,3rem)] leading-[1.25]">Every stitch is made with intention.</h2>
          <p className="mb-4 text-[0.85rem] uppercase tracking-[0.16em] text-[var(--accent)]">{FOUNDER.name}</p>
          <p className="mb-6 text-[1rem] leading-[1.9] text-[#5C5450]">{FOUNDER.craftStory}</p>
          <PlaceholderNote>{FOUNDER.shortBio}</PlaceholderNote>
          <div className="mt-10">
            <Link href="/about" className="btn-dark">
              Read the craft story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] px-[var(--gutter)] py-[clamp(3rem,7vw,5rem)] text-center">
        <p className="mb-2 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">Follow us</p>
        <h2 className="mb-2 text-[clamp(1.6rem,3vw,2.2rem)]">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            {SITE.instagramHandle}
            <span className="sr-only"> on Instagram (opens in a new tab)</span>
          </a>
        </h2>
        <p className="mb-7 text-[0.88rem] text-[var(--muted)]">
          Shop the pieces on this site, then share the product link in posts and Stories.
        </p>
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 border border-[var(--text)] px-7 text-[0.75rem] uppercase tracking-[0.16em]"
        >
          Follow on Instagram
        </a>
      </section>

      <section className="relative overflow-hidden bg-[#1A1208] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="relative mx-auto max-w-[560px] text-center">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.28em] text-[var(--accent)]">Stay in the loop</p>
          <h2 className="mb-4 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-[1.2] text-[#FAF7F4]">
            New pieces.
            <br />
            First access.
          </h2>
          <p className="mb-10 text-[0.9rem] leading-[1.8] text-[var(--muted)]">
            Sign up to hear about new collections, behind-the-scenes, and exclusive early access.
          </p>
          <NewsletterForm />
          <p className="mt-5 text-[0.75rem] text-[var(--muted)]">
            See our{" "}
            <Link href="/privacy" className="border-b border-[#9A8F8780]">
              privacy policy
            </Link>{" "}
            for how we use your email.
          </p>
        </div>
      </section>
    </>
  );
}
