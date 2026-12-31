"use client";

import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{
        backgroundColor: "#2C2C2C",
        color: "#E8DDD3",
        padding:
          "clamp(3rem, 7vw, 4rem) var(--gutter) calc(2rem + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div className="footer-grid">
        <div className="footer-brand">
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "1.3rem",
              fontWeight: 500,
              color: "#FAF7F4",
              marginBottom: "0.75rem",
            }}
          >
            Bloomingdew
          </p>
          <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "#9A8F87", maxWidth: "28ch" }}>
            Handcrafted clothing made with love. Every piece tells a story.
          </p>
        </div>
        <nav aria-label="Shop">
          <h2 className="mb-2 text-[0.75rem] font-medium uppercase tracking-[0.15em] text-[#FAF7F4]">
            Explore
          </h2>
          <ul>
            <li>
              <Link className="footer-link" href="/shop">
                Shop All
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/shop?category=zaria-bubu">
                Zaria Bubu
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/shop?category=sade-bubu">
                Sade Bubu
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/custom">
                Made for You
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/order-guide">
                Order Guide
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/about">
                About
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Help and policies">
          <h2 className="mb-2 text-[0.75rem] font-medium uppercase tracking-[0.15em] text-[#FAF7F4]">
            Help
          </h2>
          <ul>
            <li>
              <Link className="footer-link" href="/faq">
                FAQ
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/contact">
                Contact
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/refund-policy">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/privacy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/terms">
                Terms
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-2 text-[0.75rem] font-medium uppercase tracking-[0.15em] text-[#FAF7F4]">
            Get in Touch
          </h2>
          <ul>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Instagram
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="footer-link">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-link">
                WhatsApp {SITE.whatsappDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 pt-6 text-[0.78rem] text-[#9A8F87]">
        <span>© 2026 Bloomingdew. All rights reserved.</span>
        <span>Made with love.</span>
      </div>
    </footer>
  );
}
