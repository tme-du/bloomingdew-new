export type AnalyticsEventName =
  | "page_view"
  | "view_item"
  | "add_to_cart"
  | "remove_from_cart"
  | "view_cart"
  | "begin_checkout"
  | "add_shipping_info"
  | "add_payment_info"
  | "purchase"
  | "generate_lead"
  | "whatsapp_click"
  | "abandoned_checkout";

type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, payload?: Record<string, unknown>) => void; page?: () => void };
  }
}

export function trackEvent(name: AnalyticsEventName, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") return;

  const event = { event: name, ...payload, ts: Date.now() };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(event);

  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }

  if (window.ttq?.track) {
    window.ttq.track(name, payload);
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", name, payload);
  }
}
