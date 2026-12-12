"use client";

import { useEffect, useId, useRef, useState } from "react";
import { process } from "@/content/site";
import { Accent, Container, Eyebrow, cx } from "@/components/ui/primitives";
import { smoothScroll } from "@/components/ui/smooth-scroll";

const pad = (n: number) => String(n).padStart(2, "0");

export function Process() {
  const [track, setTrack] = useState(0);
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const baseId = useId();
  const steps = process.tracks[track].steps;
  const last = steps.length - 1;

  // The step crossing the middle of the viewport is the active one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [track]);

  const selectTrack = (i: number) => {
    setTrack(i);
    setActive(0);
  };

  return (
    <section id="process" aria-labelledby="process-title" className="on-light bg-sand-50 py-28 text-ink sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="reveal">
            <Eyebrow>{process.eyebrow}</Eyebrow>
            <h2
              id="process-title"
              className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              Our <Accent>Process.</Accent>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">{process.description}</p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a workflow"
            className="reveal mt-10 inline-flex flex-wrap gap-1 rounded-full border border-ink/10 bg-white p-1.5 shadow-[0_10px_30px_-18px_rgb(30_22_25/0.35)]"
          >
            {process.tracks.map((t, i) => (
              <button
                key={t.id}
                id={`${baseId}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={track === i}
                aria-controls={`${baseId}-panel`}
                onClick={() => selectTrack(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + process.tracks.length) % process.tracks.length;
                    selectTrack(next);
                    document.getElementById(`${baseId}-tab-${next}`)?.focus();
                  }
                }}
                tabIndex={track === i ? 0 : -1}
                className={cx(
                  "rounded-full px-5 py-2.5 font-display text-sm font-medium transition-colors duration-300",
                  track === i ? "bg-plum-600 text-sand-50" : "text-ink-muted hover:text-ink",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Step index: a rail that fills to the current step; each row jumps to its card. */}
          <nav aria-label="Process steps" className="reveal relative mt-12 hidden max-w-md lg:block">
            <span aria-hidden="true" className="absolute bottom-[22px] left-[11px] top-[22px] w-px bg-ink/10">
              <span
                className="absolute inset-0 origin-top bg-plum-600 transition-transform duration-700 ease-out-expo"
                style={{ transform: `scaleY(${last ? active / last : 0})` }}
              />
            </span>
            <ol>
              {steps.map((step, i) => {
                const on = i === active;
                return (
                  <li key={`${track}-${step.title}`}>
                    <button
                      type="button"
                      aria-current={on ? "step" : undefined}
                      onClick={() => {
                        const card = stepRefs.current[i];
                        if (card) smoothScroll.center(card);
                      }}
                      className="group grid h-11 w-full grid-cols-[1.5rem_2.5rem_minmax(0,1fr)] items-center gap-3 text-left"
                    >
                      <span aria-hidden="true" className="grid place-items-center">
                        <span
                          className={cx(
                            "size-3 rounded-full border transition-[scale,background-color,border-color,box-shadow] duration-500 ease-out-expo",
                            on
                              ? "scale-100 border-plum-600 bg-plum-600 shadow-[0_0_0_5px_rgb(102_68_79/0.14)]"
                              : i < active
                                ? "scale-75 border-plum-600 bg-plum-600"
                                : "scale-75 border-ink/25 bg-sand-50",
                          )}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className={cx(
                          "font-serif text-xl italic leading-none transition-colors duration-500",
                          on ? "text-plum-600" : "text-ink/30 group-hover:text-ink/55",
                        )}
                      >
                        {pad(i + 1)}
                      </span>
                      <span
                        className={cx(
                          "truncate font-display text-[17px] tracking-[-0.015em] transition-colors duration-500",
                          on ? "text-ink" : "text-ink-muted/75 group-hover:text-ink",
                        )}
                      >
                        <span className="sr-only">Step {i + 1}: </span>
                        {step.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        <ol
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${track}`}
          className="flex flex-col gap-4"
        >
          {steps.map((step, i) => {
            const on = i === active;
            return (
              <li
                key={`${track}-${step.title}`}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className={cx(
                  "grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-[26px] border bg-white p-6 transition-[opacity,box-shadow,border-color] duration-500 ease-out-expo sm:gap-9 sm:p-10",
                  on
                    ? "border-plum-600/25 shadow-[0_30px_60px_-30px_rgb(102_68_79/0.45)]"
                    : "border-ink/8 lg:opacity-50",
                )}
              >
                <div className="flex w-11 flex-col items-center gap-3 pt-1 sm:w-16" aria-hidden="true">
                  <span
                    className={cx(
                      "font-serif text-[2.5rem] italic leading-[0.8] tracking-[-0.02em] transition-colors duration-500 sm:text-[3.25rem]",
                      on ? "text-plum-600" : "text-plum-300",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cx(
                      "h-8 w-px transition-colors duration-500 sm:h-10",
                      on ? "bg-plum-600/40" : "bg-ink/10",
                    )}
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
