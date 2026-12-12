"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/components/ui/primitives";

type Tone = "kw" | "fn" | "str" | "prop" | "plain";
type Token = { text: string; tone: Tone };

/** hero.code, split into syntax tokens. */
const SOURCE: Token[][] = [
  [
    { text: "const", tone: "kw" },
    { text: " developer = ", tone: "plain" },
    { text: "new", tone: "kw" },
    { text: " ", tone: "plain" },
    { text: "Nizam", tone: "fn" },
    { text: "();", tone: "plain" },
  ],
  [
    { text: "developer.", tone: "plain" },
    { text: "init", tone: "fn" },
    { text: "({ ", tone: "plain" },
    { text: "status", tone: "prop" },
    { text: ": ", tone: "plain" },
    { text: "'Elite'", tone: "str" },
    { text: " });", tone: "plain" },
  ],
  [
    { text: "developer.", tone: "plain" },
    { text: "build", tone: "fn" },
    { text: "(", tone: "plain" },
    { text: "'Future'", tone: "str" },
    { text: ");", tone: "plain" },
  ],
];

const TONE: Record<Tone, string> = {
  kw: "text-plum-300",
  fn: "text-sand-50",
  str: "text-sand-300",
  prop: "text-plum-200",
  plain: "text-sand-100/60",
};

/** Character offsets precomputed once so rendering is a pure function of `count`. */
const LINES = (() => {
  let offset = 0;
  return SOURCE.map((tokens) => {
    const start = offset;
    const withOffsets = tokens.map((t) => {
      const tok = { ...t, start: offset };
      offset += t.text.length;
      return tok;
    });
    return { start, end: offset, tokens: withOffsets };
  });
})();
const TOTAL = LINES[LINES.length - 1].end;

/**
 * Editor body for the hero: the code types itself once, then the pipeline below
 * it ticks through its steps once. Server render (and reduced motion, or a late
 * hydration) shows the finished state. Decorative: the hero exposes the code as
 * sr-only text.
 */
export function HeroEditor({ steps }: { steps: string[] }) {
  const [count, setCount] = useState(TOTAL);
  const [done, setDone] = useState(steps.length);

  useEffect(() => {
    // Skip for reduced motion, or if JS arrived late (avoid re-typing text the user already sees).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || performance.now() > 2500) return;
    let n = 0;
    let stage = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      stage += 1;
      setDone(stage);
      if (stage < steps.length) timer = setTimeout(tick, 420);
    };
    const type = () => {
      n += 1;
      setCount(n);
      timer = n < TOTAL ? setTimeout(type, 28 + Math.random() * 40) : setTimeout(tick, 500);
    };
    const frame = requestAnimationFrame(() => {
      setCount(0);
      setDone(0);
      timer = setTimeout(type, 600);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [steps.length]);

  const caretLine = Math.max(0, LINES.findIndex((l) => count < l.end));
  const caretAt = count >= TOTAL ? LINES.length - 1 : caretLine;

  return (
    <div aria-hidden="true">
      <div className="px-4 py-6 font-mono text-[clamp(9.5px,2.95vw,12.5px)] leading-7 sm:px-6 sm:py-7 sm:text-sm sm:leading-8">
        {LINES.map((line, i) => (
          <div key={i} className="flex gap-3.5 whitespace-pre sm:gap-5">
            <span className="w-4 shrink-0 select-none text-right text-sand-100/25">{i + 1}</span>
            <span>
              {line.tokens.map((tok, j) => {
                const part = tok.text.slice(0, Math.max(0, count - tok.start));
                return part ? (
                  <span key={j} className={TONE[tok.tone]}>
                    {part}
                  </span>
                ) : null;
              })}
              {i === caretAt && (
                <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] animate-pulse bg-sand-300" />
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Pipeline: steps fill in left to right; each connector fills as its step completes.
          Below 400px there is no room for connectors, so the steps are just spaced out. */}
      <ol className="flex items-center justify-between gap-1 border-t border-sand-50/[0.06] px-4 py-4 sm:gap-3 sm:px-6">
        {steps.map((step, i) => {
          const isDone = i < done;
          const isNext = i === done;
          return (
            <li key={step} className={cx("flex items-center gap-1.5 sm:gap-3", i > 0 && "min-[400px]:flex-1")}>
              {i > 0 && (
                <span className="relative hidden h-px min-w-0 flex-1 overflow-hidden bg-sand-50/10 min-[400px]:block">
                  <span
                    className={cx(
                      "absolute inset-0 origin-left bg-sand-300/70 transition-transform duration-500 ease-out-expo",
                      isDone ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              )}
              <span className="flex items-center gap-1 sm:gap-2">
                <span
                  className={cx(
                    "grid size-4 shrink-0 place-items-center sm:size-[18px] rounded-full border transition-colors duration-500",
                    isDone ? "border-sand-300 bg-sand-300 text-plum-950" : "border-sand-50/20 text-transparent",
                  )}
                >
                  {isDone ? (
                    <Icon name="check" className="size-2.5" strokeWidth={3} />
                  ) : (
                    <span
                      className={cx("size-1.5 rounded-full", isNext ? "animate-pulse bg-sand-300" : "bg-sand-50/20")}
                    />
                  )}
                </span>
                <span
                  className={cx(
                    "font-mono text-[9.5px] uppercase tracking-[0.06em] transition-colors duration-500 min-[400px]:text-[10px] min-[400px]:tracking-[0.1em] sm:text-[10.5px] sm:tracking-[0.14em]",
                    isDone ? "text-sand-100/80" : "text-sand-100/35",
                  )}
                >
                  {step}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
