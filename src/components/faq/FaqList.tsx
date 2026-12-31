"use client";

import { useState } from "react";
import { FAQ_SECTIONS } from "@/data/faq";

export function FaqList() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      {FAQ_SECTIONS.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <div className="flex flex-col">
            {section.items.map((item) => {
              const id = `${section.title}-${item.q}`;
              const expanded = open === id;
              return (
                <div key={item.q} className="border-b border-[var(--secondary)]">
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-[0.95rem]"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : id)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded ? <p className="pb-4">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
