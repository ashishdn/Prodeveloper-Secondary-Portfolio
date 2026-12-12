"use client";

import { useId, useMemo, useState } from "react";
import { faq, links } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { Accent, ButtonLink, Container, Eyebrow, cx } from "@/components/ui/primitives";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const baseId = useId();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faq.items
      .map((item, i) => ({ ...item, i }))
      .filter((item) => !q || `${item.q} ${item.a}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light bg-sand-50 pb-20 pt-28 text-ink sm:pb-24 sm:pt-36">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="reveal lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2
            id="faq-title"
            className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]"
          >
            Frequently Asked <Accent>Qs.</Accent>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">{faq.description}</p>

          <label className="mt-10 flex items-center gap-3 rounded-full border border-ink/12 bg-white px-5 py-4 shadow-[0_10px_30px_-20px_rgb(30_22_25/0.35)] transition-[border-color,box-shadow] focus-within:border-plum-600 focus-within:shadow-[0_0_0_4px_rgb(102_68_79/0.12)]">
            <Icon name="search" className="size-5 text-ink-muted" />
            <span className="sr-only">Search questions</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a question… try “speed”"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-muted/70"
            />
          </label>

          <div className="mt-8">
            <ButtonLink href={links.faq} variant="secondary" icon="arrowUpRight">
              View All FAQs
            </ButtonLink>
          </div>
        </div>

        <div className="reveal">
          <p className="sr-only" aria-live="polite">
            {query.trim() ? `${visible.length} matching question${visible.length === 1 ? "" : "s"}` : ""}
          </p>
          <ul className="border-t border-ink/12">
            {visible.map(({ q, a, i }) => {
              const isOpen = open === i;
              return (
                <li key={q} className="border-b border-ink/12">
                  <h3>
                    <button
                      id={`${baseId}-q-${i}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${baseId}-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left font-display text-lg font-semibold tracking-[-0.02em] transition-colors hover:text-plum-600 sm:text-[1.4rem]"
                    >
                      {q}
                      <span
                        className={cx(
                          "grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo",
                          isOpen ? "rotate-45 border-plum-600 bg-plum-600 text-sand-50" : "border-ink/15 group-hover:border-plum-600",
                        )}
                      >
                        <Icon name="plus" className="size-4" strokeWidth={2} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${baseId}-a-${i}`}
                    role="region"
                    aria-labelledby={`${baseId}-q-${i}`}
                    inert={!isOpen}
                    className={cx(
                      "grid transition-[grid-template-rows] duration-500 ease-out-expo",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-8 pr-14 leading-relaxed text-ink-muted">{a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {visible.length === 0 && (
            <p className="py-10 text-ink-muted">
              No matching question.{" "}
              <a href={links.faq} className="font-medium text-plum-600 underline underline-offset-4">
                Browse the full FAQ
              </a>
              .
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
