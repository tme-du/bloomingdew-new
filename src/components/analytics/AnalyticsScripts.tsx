"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const TIKTOK_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;

export function AnalyticsScripts() {
  const pathname = usePathname();

  useEffect(() => {
    if (GA_ID && !document.getElementById("bd-ga")) {
      const script = document.createElement("script");
      script.id = "bd-ga";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(script);
      window.dataLayer = window.dataLayer ?? [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args as unknown as Record<string, unknown>);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, { send_page_view: false });
    }

    if (TIKTOK_ID && !document.getElementById("bd-tiktok")) {
      const script = document.createElement("script");
      script.id = "bd-tiktok";
      script.async = true;
      script.src = "https://analytics.tiktok.com/i18n/pixel/events.js";
      script.onload = () => {
        const ttq = (window as Window & { TiktokAnalyticsObject?: string; ttq?: Window["ttq"] & { load?: (id: string) => void } }).ttq;
        ttq?.load?.(TIKTOK_ID);
        ttq?.page?.();
      };
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    trackEvent("page_view", { page_path: pathname });
    if (typeof window.gtag === "function" && GA_ID) {
      window.gtag("event", "page_view", { page_path: pathname });
    }
  }, [pathname]);

  return null;
}
