import {
  ABUJA_STATE_NAMES,
  DHL_ZONES,
  FREE_SHIPPING,
  GIG_ZONES,
  LAGOS_STATE_NAMES,
  NORTH_AMERICA_COUNTRIES,
  PLACEHOLDER_EXTRA_HALF_KG_USD,
  PLACEHOLDER_ITEM_WEIGHT_KG,
  SHIPPING_PLACEHOLDER_NOTICE,
  SHIPPING_RATES_CONFIRMED,
  UK_EUROPE_COUNTRIES,
  WEST_AFRICA_COUNTRIES,
  type DhlZoneId,
  type GigZoneId,
} from "@/config/shipping-rates";
import { COUNTRIES } from "@/data/countries";

export { COUNTRIES as CHECKOUT_COUNTRIES };
export { SHIPPING_PLACEHOLDER_NOTICE, SHIPPING_RATES_CONFIRMED };

export type ShippingQuote = {
  id: string;
  label: string;
  carrier: "GIG" | "DHL";
  amountUsd: number;
  transitDays: string;
  processingNote: string;
  placeholder: boolean;
  zone: GigZoneId | DhlZoneId;
};

export function taxRateForCountry(country: string): number {
  return country === "Nigeria" ? 7 : 0;
}

export function estimateCartWeightKg(itemCount: number): number {
  return Math.max(itemCount, 1) * PLACEHOLDER_ITEM_WEIGHT_KG;
}

function extraWeightCharge(weightKg: number, kind: "nigeria" | "international"): number {
  // Base placeholder rates cover the first kilogram, so a single bubu stays on the zone rate.
  const extraKg = Math.max(0, weightKg - 1);
  const extraBands = Math.ceil(extraKg / 0.5);
  return extraBands * PLACEHOLDER_EXTRA_HALF_KG_USD[kind];
}

function gigZoneForState(state: string): GigZoneId {
  const normalised = state.trim().toLowerCase();
  if (LAGOS_STATE_NAMES.some((name) => name.toLowerCase() === normalised)) return "lagos";
  if (ABUJA_STATE_NAMES.some((name) => name.toLowerCase() === normalised)) return "abuja";
  return "nigeria-other";
}

export function dhlZoneForCountry(country: string): DhlZoneId {
  if ((WEST_AFRICA_COUNTRIES as readonly string[]).includes(country)) return "west-africa";
  if ((UK_EUROPE_COUNTRIES as readonly string[]).includes(country)) return "uk-europe";
  if ((NORTH_AMERICA_COUNTRIES as readonly string[]).includes(country)) return "north-america";
  return "rest-of-world";
}

export function quoteShipping(input: {
  country: string;
  state?: string;
  itemCount: number;
  subtotalUsd: number;
}): ShippingQuote {
  const weightKg = estimateCartWeightKg(input.itemCount);
  const placeholder = !SHIPPING_RATES_CONFIRMED;
  const processingNote = "Pieces are made to order. Lead time is shown on each product page, then the parcel is dispatched.";

  if (input.country === "Nigeria") {
    const zone = gigZoneForState(input.state ?? "");
    const base = GIG_ZONES[zone];
    let amountUsd = base.amountUsd + extraWeightCharge(weightKg, "nigeria");
    if (FREE_SHIPPING.enabled && FREE_SHIPPING.thresholdUsd != null && input.subtotalUsd >= FREE_SHIPPING.thresholdUsd) {
      amountUsd = 0;
    }
    return {
      id: zone,
      label: base.label,
      carrier: "GIG",
      amountUsd: Math.round(amountUsd * 100) / 100,
      transitDays: base.transitDays,
      processingNote,
      placeholder,
      zone,
    };
  }

  const zone = dhlZoneForCountry(input.country);
  const base = DHL_ZONES[zone];
  let amountUsd = base.amountUsd + extraWeightCharge(weightKg, "international");
  if (FREE_SHIPPING.enabled && FREE_SHIPPING.thresholdUsd != null && input.subtotalUsd >= FREE_SHIPPING.thresholdUsd) {
    amountUsd = 0;
  }
  return {
    id: zone,
    label: base.label,
    carrier: "DHL",
    amountUsd: Math.round(amountUsd * 100) / 100,
    transitDays: base.transitDays,
    processingNote,
    placeholder,
    zone,
  };
}

export function shippingSummaryLines(): string[] {
  return [
    `Nigeria · GIG · Lagos placeholder from $${GIG_ZONES.lagos.amountUsd}, Abuja from $${GIG_ZONES.abuja.amountUsd}, other states from $${GIG_ZONES["nigeria-other"].amountUsd}.`,
    `International · DHL · West Africa from $${DHL_ZONES["west-africa"].amountUsd}, UK & Europe from $${DHL_ZONES["uk-europe"].amountUsd}, US & Canada from $${DHL_ZONES["north-america"].amountUsd}, elsewhere from $${DHL_ZONES["rest-of-world"].amountUsd}.`,
    "Final rates stay in src/config/shipping-rates.ts until the founder confirms the carrier cards.",
  ];
}
