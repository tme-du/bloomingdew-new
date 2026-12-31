"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { NIGERIA_STATES } from "@/data/nigeria-states";
import { trackEvent } from "@/lib/analytics";
import {
  CHECKOUT_COUNTRIES,
  SHIPPING_PLACEHOLDER_NOTICE,
  quoteShipping,
  taxRateForCountry,
} from "@/lib/shipping";

export default function CheckoutPage() {
  const { cart, formatPrice, currency, clearCart } = useStore();
  const [step, setStep] = useState<"shipping" | "payment" | "done">("shipping");
  const [country, setCountry] = useState("Nigeria");
  const [stateRegion, setStateRegion] = useState("Lagos");
  const [payment, setPayment] = useState<"paystack" | "square" | "card">("paystack");
  const [status, setStatus] = useState("");
  const [orderRef, setOrderRef] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    postcode: "",
  });

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);
  const quote = useMemo(
    () => quoteShipping({ country, state: stateRegion, itemCount, subtotalUsd: subtotal }),
    [country, stateRegion, itemCount, subtotal],
  );
  const taxRate = taxRateForCountry(country);
  const tax = Math.round(subtotal * taxRate) / 100;
  const total = Math.round((subtotal + tax + quote.amountUsd) * 100) / 100;

  useEffect(() => {
    if (cart.length > 0) {
      trackEvent("begin_checkout", { value: subtotal, currency: "USD", items: cart.length });
    }
  }, [cart.length, subtotal]);

  if (cart.length === 0 && step !== "done") {
    return (
      <div className="container-bd py-20 text-center">
        <h1 className="mb-4 text-[2rem]">Your bag is empty</h1>
        <Link href="/shop" className="btn-dark">
          Continue Shopping
        </Link>
      </div>
    );
  }

  function onCountryChange(next: string) {
    setCountry(next);
    setStateRegion(next === "Nigeria" ? "Lagos" : "");
  }

  async function captureAbandon(email: string) {
    if (!email.includes("@") || cart.length === 0) return;
    await fetch("/api/checkout/abandon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, itemCount }),
    }).catch(() => undefined);
    trackEvent("abandoned_checkout", { email_captured: true, items: cart.length });
  }

  async function placeOrder(event: FormEvent) {
    event.preventDefault();
    setStatus("Preparing payment…");
    trackEvent("add_payment_info", { payment_type: payment, value: total });
    const response = await fetch("/api/paystack/initialize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.email,
        amountUsd: total,
        shippingUsd: quote.amountUsd,
        currency,
        items: cart,
        shipping: quote,
        customer: { ...form, country, state: stateRegion },
        payment,
      }),
    });
    const data = (await response.json()) as {
      stub?: boolean;
      reference?: string;
      message?: string;
      authorizationUrl?: string;
    };
    if (data.authorizationUrl) {
      window.location.href = data.authorizationUrl;
      return;
    }
    const reference = data.reference ?? `BD-${Date.now()}`;
    setOrderRef(reference);
    setStatus(data.message ?? "Order received.");
    trackEvent("purchase", { transaction_id: reference, value: total, shipping: quote.amountUsd });
    clearCart();
    setStep("done");
  }

  if (step === "done") {
    return (
      <div className="container-bd py-20 text-center">
        <p className="mb-3 text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">Thank you</p>
        <h1 className="mb-4 text-[clamp(2rem,4vw,3rem)]">Your order is in.</h1>
        <p className="mx-auto mb-3 max-w-lg text-[#5C5450]">{status}</p>
        <p className="mb-8 text-[0.9rem] text-[var(--muted)]">Reference: {orderRef}</p>
        <Link href="/shop" className="btn-dark">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-[var(--gutter)] py-12 pb-24">
      <div className="mb-10 text-center">
        <p className="text-[1.6rem]" style={{ fontFamily: "var(--serif)" }}>
          Bloomingdew
        </p>
      </div>
      <div className="mb-12 flex items-center justify-center gap-4 text-[0.75rem] uppercase tracking-[0.1em]">
        {["Bag", "Shipping", "Payment"].map((label, index) => (
          <div key={label} className="flex items-center gap-4">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[0.7rem] text-[#FAF7F4]"
              style={{
                background:
                  index === 0 || (step === "shipping" && index === 1) || (step === "payment" && index === 2)
                    ? "#C9A882"
                    : "#E8DDD3",
              }}
            >
              {index + 1}
            </span>
            <span>{label}</span>
            {index < 2 ? <span className="h-px w-10 bg-[var(--secondary)]" /> : null}
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        {step === "shipping" ? (
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              trackEvent("add_shipping_info", {
                country,
                state: stateRegion,
                shipping_tier: quote.label,
                value: quote.amountUsd,
              });
              setStep("payment");
            }}
          >
            <h1 className="mb-2 text-[1.6rem]">Shipping Information</h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First Name *" value={form.firstName} onChange={(value) => setForm({ ...form, firstName: value })} />
              <Field label="Last Name *" value={form.lastName} onChange={(value) => setForm({ ...form, lastName: value })} />
            </div>
            <Field
              label="Email *"
              type="email"
              value={form.email}
              onChange={(value) => setForm({ ...form, email: value })}
              onBlur={() => void captureAbandon(form.email)}
            />
            <Field label="Phone *" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
            <Field label="Address *" value={form.address} onChange={(value) => setForm({ ...form, address: value })} />
            <Field label="Apartment, suite, etc. (optional)" value={form.apartment} onChange={(value) => setForm({ ...form, apartment: value })} required={false} />
            <label className="text-[0.8rem]">
              Country *
              <select className="form-field mt-1" value={country} onChange={(event) => onCountryChange(event.target.value)} required>
                {CHECKOUT_COUNTRIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City *" value={form.city} onChange={(value) => setForm({ ...form, city: value })} placeholder="Lagos" />
              {country === "Nigeria" ? (
                <label className="text-[0.8rem]">
                  State *
                  <select className="form-field mt-1" value={stateRegion} onChange={(event) => setStateRegion(event.target.value)} required>
                    {NIGERIA_STATES.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              ) : (
                <Field label="State / Region *" value={stateRegion} onChange={setStateRegion} />
              )}
            </div>
            <Field
              label="Postal code (optional)"
              value={form.postcode}
              onChange={(value) => setForm({ ...form, postcode: value })}
              required={false}
            />
            <p className="text-[0.78rem] text-[var(--muted)]">
              Postal code is optional so Nigerian addresses without a postcode can still check out. Add one if your country uses it.
            </p>
            <fieldset className="mt-2">
              <legend className="mb-3 text-[0.8rem] uppercase tracking-[0.12em]">Shipping</legend>
              <div className="border border-[var(--secondary)] p-4">
                <p>{quote.label}</p>
                <p className="text-[0.8rem] text-[var(--muted)]">
                  {quote.carrier} · {quote.transitDays}
                </p>
                <p className="mt-2">{formatPrice(quote.amountUsd)}</p>
                <p className="mt-2 text-[0.78rem] text-[var(--muted)]">{quote.processingNote}</p>
              </div>
            </fieldset>
            <PlaceholderNote>{SHIPPING_PLACEHOLDER_NOTICE}</PlaceholderNote>
            <button type="submit" className="btn-dark mt-4 self-start">
              Continue to Payment
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={placeOrder}>
            <h1 className="mb-2 text-[1.6rem]">Payment</h1>
            <p className="text-[0.9rem] text-[#5C5450]">
              Shipping to {form.city}, {stateRegion}, {country} · {quote.carrier} · {formatPrice(quote.amountUsd)}
            </p>
            <label className="flex gap-3 border border-[var(--secondary)] p-4">
              <input type="radio" checked={payment === "paystack"} onChange={() => setPayment("paystack")} />
              <span>
                Pay with Paystack
                <span className="block text-[0.8rem] text-[var(--muted)]">Pay in Nigerian Naira when Paystack is configured.</span>
              </span>
            </label>
            <label className="flex gap-3 border border-[var(--secondary)] p-4">
              <input type="radio" checked={payment === "square"} onChange={() => setPayment("square")} />
              <span>
                Pay with Square
                <span className="block text-[0.8rem] text-[var(--muted)]">Card payments for diaspora buyers once Square keys are added.</span>
              </span>
            </label>
            <label className="flex gap-3 border border-[var(--secondary)] p-4">
              <input type="radio" checked={payment === "card"} onChange={() => setPayment("card")} />
              <span>
                Credit / Debit card
                <span className="block text-[0.8rem] text-[var(--muted)]">This preview uses a stub until live keys are added.</span>
              </span>
            </label>
            <p className="text-[0.8rem] text-[var(--muted)]">
              By placing this order you agree that all purchases are final sale. See our{" "}
              <Link href="/refund-policy" className="border-b border-[var(--accent)]">
                Refund, Return & Exchange Policy
              </Link>
              .
            </p>
            {status ? <p className="text-[0.85rem]">{status}</p> : null}
            <div className="flex gap-3">
              <button type="button" className="tap underline" onClick={() => setStep("shipping")}>
                Back
              </button>
              <button type="submit" className="btn-dark">
                Place Order · {formatPrice(total)}
              </button>
            </div>
          </form>
        )}

        <aside className="h-fit border border-[var(--secondary)] bg-[var(--bg)] p-8">
          <h2 className="mb-4 text-[1.2rem]">Order Summary</h2>
          <ul className="mb-4 flex flex-col gap-3">
            {cart.map((item) => (
              <li key={item.key} className="flex justify-between gap-3 text-[0.88rem]">
                <span>
                  {item.name} × {item.quantity}
                  <span className="block text-[0.75rem] text-[var(--muted)]">Size {item.size}</span>
                </span>
                <span>{formatPrice(item.priceUsd * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-[var(--secondary)] pt-3 text-[0.9rem]">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-[0.9rem]">
            <span>Shipping</span>
            <span>{formatPrice(quote.amountUsd)}</span>
          </div>
          <p className="mt-1 text-[0.75rem] text-[var(--muted)]">
            {quote.label} · {quote.transitDays}
          </p>
          {taxRate > 0 ? (
            <div className="mt-2 flex justify-between text-[0.9rem]">
              <span>Tax ({taxRate}%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
          ) : null}
          <div className="mt-4 flex justify-between border-t border-[var(--secondary)] pt-3">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = true,
  placeholder,
  onBlur,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  onBlur?: () => void;
}) {
  return (
    <label className="text-[0.8rem]">
      {label}
      <input
        className="form-field mt-1"
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    </label>
  );
}
