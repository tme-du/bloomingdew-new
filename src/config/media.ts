/**
 * VIDEO AND MODEL PLACEHOLDERS
 *
 * Homepage and product pages have video slots. Sade studio clips already
 * exist and play on those product pages. A dedicated hero / movement
 * reshoot is still needed. Model height and size worn were not supplied.
 */

export const HOMEPAGE_VIDEO = {
  /** Existing Sade studio clip used until a dedicated hero film is shot. */
  src: "/videos/sade/sade-bubu-emerald-long-hair.mp4",
  poster: "/images/sade/sade-bubu-emerald-01-long-hair.jpg",
  label: "Sade Bubu studio clip",
  needsDedicatedReshoot: true,
  reshootNote:
    "Placeholder motion slot. Replace with a 3–8 second hero clip from the planned reshoot: walk, turn, and fabric movement, with no equipment in frame.",
} as const;

export const MODEL_FIT = {
  confirmed: false,
  height: "[Model height — to be confirmed]",
  sizeWorn: "[Size worn — to be confirmed]",
  notes: "Add the model's height and the size worn on each product once the studio confirms them.",
} as const;

export const SIZE_EXCHANGE = {
  decided: false,
  offered: false,
  note: "The published policy is final sale with no size exchange. The founder still needs to decide whether to offer a size exchange before launch.",
} as const;
