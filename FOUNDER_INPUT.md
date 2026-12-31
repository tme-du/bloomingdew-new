# Founder input still needed

These items are implemented as placeholders or config. They should not be treated as confirmed facts.

1. **DHL and GIG rates.** Edit `src/config/shipping-rates.ts` with the confirmed rate cards, then set `SHIPPING_RATES_CONFIRMED` to `true`.
2. **Free shipping.** Decide whether to offer a threshold. `FREE_SHIPPING` is currently disabled.
3. **Founder name, portrait, and bio.** Edit `src/config/founder.ts`. The site currently says `[Founder name — to be confirmed]`.
4. **Model height and size worn.** Edit `src/config/media.ts`.
5. **Size chart measurements for sizes 8, 10, and 20.** Sizes 12–18 keep the published inch figures. The missing rows say “To confirm”.
6. **Reviews and customer photos.** Add real entries to `src/config/reviews.ts`. The reviews section stays empty until then.
7. **Hero and product movement video.** Homepage currently plays an existing Sade studio clip. A dedicated 3–8 second reshoot is still needed. Zaria product pages show a video slot until those clips exist.
8. **WhatsApp number.** The site uses `+234 906 201 3707` from the refund policy. The follow-up email also listed `+234 812 298 4300`. Choose one number and use it everywhere, including Instagram.
9. **Size exchange.** The published policy is final sale. Decide whether to offer a size exchange.
10. **Payment test orders.** After Paystack and Square keys are added and live charges are wired, run one low-value live order on each processor and confirm the order record and confirmation email.
11. **Instagram bio.** Point the bio link to the shop and put product URLs in posts and Stories. That change is on Instagram, not in this repo.
12. **Google Workspace billing.** Confirm `info@` and order mail stay active.
13. **Abandoned-checkout email.** `/api/checkout/abandon` stores the email locally and does not send mail yet.

The previous 53-piece live catalog had duplicate Amber listings, a `$99.96` MIA Dress price, and a miscategorised Raven Set. This launch catalog only includes Zaria Bubu and Sade Bubu, so those old listings are not on this site.
