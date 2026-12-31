/**
 * FOUNDER AND CRAFT STORY — PLACEHOLDERS
 *
 * The live site refers to "The woman behind Bloomingdew" and does not name
 * the founder. Do not publish a name, portrait, or biography until the
 * founder supplies them.
 */

export const FOUNDER = {
  nameConfirmed: false,
  name: "[Founder name — to be confirmed]",
  role: "Founder & maker",
  portraitSrc: null as string | null,
  portraitAlt: "Portrait of the Bloomingdew founder — photo to be supplied",
  shortBio:
    "[Founder bio placeholder] Add a short first-person note about who makes Bloomingdew, where the work happens in Lagos, and why each piece is cut and finished by hand.",
  craftStory:
    "Bloomingdew is a Lagos studio making handcrafted bubus. Each piece is cut, sewn, and finished by hand. The longer making story — fabric sourcing, beading, and the people in the workroom — still needs the founder's own words.",
  makingNotes: [
    "Handcrafted in Lagos, Nigeria.",
    "Zaria Bubu is made in metallic brocade with a beaded neckline.",
    "Sade Bubu is made in liquid organza with a beaded V-neckline.",
    "[Workroom / maker details — to be confirmed]",
  ],
} as const;
