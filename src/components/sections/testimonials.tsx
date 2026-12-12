"use client";

import Image from "next/image";
import { useState } from "react";
import { links, rating, testimonials } from "@/content/site";
import { Stars } from "@/components/ui/icon";
import { Accent, ButtonLink, Container, SectionHeading, cx } from "@/components/ui/primitives";
import { useReducedMotion } from "@/components/ui/use-reduced-motion";

export function Testimonials() {
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Auto-rotation only when the user has not asked for reduced motion.
  const auto = !useReducedMotion();

  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-plum-950 py-28 sm:py-36">
      <Container>
        <SectionHeading
          id="reviews-title"
          tone="dark"
          eyebrow={testimonials.eyebrow}
          title={
            <>
              Loved by <Accent tone="dark">Clients.</Accent>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
          {/* Rating */}
          <div className="reveal on-light flex flex-col justify-between gap-12 rounded-[28px] bg-sand-300 p-8 text-plum-950 sm:p-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-plum-700">{rating.label}</span>
            <div>
              <p className="font-display text-[clamp(5rem,9vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
                {rating.score}
              </p>
              <Stars className="mt-4 text-plum-600" />
              <p className="mt-2 text-plum-800">{rating.reviews}</p>
            </div>
            {/* May wrap onto two lines on the narrowest phones instead of overflowing the card. */}
            <ButtonLink href={links.feedback} className="self-start whitespace-normal! leading-tight">
              Show All Success Feedbacks
            </ButtonLink>
          </div>

          {/* Featured quote */}
          <div
            className="reveal relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-sand-50/10 bg-plum-900/70 p-7 sm:p-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 47 36"
              fill="currentColor"
              className="pointer-events-none absolute right-7 top-5 h-9 w-auto text-sand-300/20 sm:right-12 sm:top-10 sm:h-11"
            >
              <path d="M0 36V20C0 9 6 2 18 0l2 5c-7 2-10 6-10.4 11H19v20H0Zm27 0V20c0-11 6-18 18-20l2 5c-7 2-10 6-10.4 11H46v20H27Z" />
            </svg>

            {/* Every review sits in the same grid cell, so the card is always as
                tall as the longest one and nothing below it moves when the
                review changes: the reviews only cross-fade. */}
            <div className="relative grid">
              {items.map((t, i) => {
                const active = i === index;
                return (
                  <figure
                    key={t.name}
                    aria-hidden={active ? undefined : true}
                    className={cx(
                      "[grid-area:1/1] transition-[opacity,translate,visibility] ease-out-expo",
                      active
                        ? "visible translate-y-0 opacity-100 delay-150 duration-700"
                        : "invisible translate-y-3 opacity-0 duration-300",
                    )}
                  >
                    <Stars className="text-sand-300" />
                    <blockquote className="mt-6 font-display text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-sand-50">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      <Avatar name={t.name} src={t.avatar} size={56} />
                      <div>
                        <p className="font-display text-lg font-semibold text-sand-50">{t.name}</p>
                        <p className="text-sm text-sand-100/55">{t.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-label="Choose a testimonial">
              {items.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-pressed={i === index}
                  aria-label={`Show review from ${t.name}`}
                  className="group flex flex-col gap-3 text-left"
                >
                  <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-sand-50/12">
                    {i < index && <span className="absolute inset-0 bg-sand-300/60" />}
                    {i === index && (
                      <span
                        key={`${index}-${auto}`}
                        onAnimationEnd={auto ? next : undefined}
                        className={cx(
                          "absolute inset-0 origin-left bg-sand-300",
                          auto ? "animate-progress" : "",
                        )}
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                      />
                    )}
                  </span>
                  <span className="flex items-center gap-2.5">
                    <Avatar name={t.name} src={t.avatar} size={28} />
                    <span
                      className={cx(
                        "truncate text-sm transition-colors",
                        i === index ? "text-sand-50" : "text-sand-100/45 group-hover:text-sand-100/80",
                      )}
                    >
                      {t.name}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Avatar({ name, src, size }: { name: string; src?: string; size: number }) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover ring-2 ring-sand-300/30"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full bg-sand-300 font-display font-semibold uppercase text-plum-950"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {name[0]}
    </span>
  );
}
