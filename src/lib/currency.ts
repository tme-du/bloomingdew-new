import {
  CURRENCIES,
  type CurrencyCode,
  type CurrencyRates,
} from "@/types/product";

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; locale: string; label: string }
> = {
  USD: { symbol: "$", locale: "en-US", label: "USD $" },
  GBP: { symbol: "£", locale: "en-GB", label: "GBP £" },
  EUR: { symbol: "€", locale: "en-IE", label: "EUR €" },
  NGN: { symbol: "₦", locale: "en-NG", label: "NGN ₦" },
  GHS: { symbol: "₵", locale: "en-GH", label: "GHS ₵" },
  KES: { symbol: "KSh", locale: "en-KE", label: "KES KSh" },
  ZAR: { symbol: "R", locale: "en-ZA", label: "ZAR R" },
  CAD: { symbol: "CA$", locale: "en-CA", label: "CAD CA$" },
  AUD: { symbol: "A$", locale: "en-AU", label: "AUD A$" },
};

/** Fallback rates from the live Bloomingdew shop, USD base. */
export const FALLBACK_RATES: CurrencyRates = {
  USD: 1,
  GBP: 0.784152,
  EUR: 0.936496,
  NGN: 1647.4277400059502,
  GHS: 12.045815,
  KES: 130.175028,
  ZAR: 17.792883,
  CAD: 1.436984,
  AUD: 1.538821,
};

export function isCurrencyCode(value: string): value is CurrencyCode {
  return (CURRENCIES as readonly string[]).includes(value);
}

export function convertFromUsd(
  amountUsd: number,
  currency: CurrencyCode,
  rates: CurrencyRates,
): number {
  const rate = rates[currency] ?? 1;
  return amountUsd * rate;
}

export function formatMoney(
  amountUsd: number,
  currency: CurrencyCode,
  rates: CurrencyRates,
): string {
  const converted = convertFromUsd(amountUsd, currency, rates);
  const meta = CURRENCY_META[currency];
  const fractionDigits = currency === "NGN" || currency === "KES" ? 0 : 2;
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: "currency",
      currency,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(converted);
  } catch {
    return `${meta.symbol}${converted.toFixed(fractionDigits)}`;
  }
}

export function pickRates(input: Record<string, number> | undefined): CurrencyRates {
  const rates = { ...FALLBACK_RATES };
  if (!input) return rates;
  for (const code of CURRENCIES) {
    const value = input[code];
    if (typeof value === "number" && Number.isFinite(value) && value > 0) {
      rates[code] = value;
    }
  }
  rates.USD = 1;
  return rates;
}
