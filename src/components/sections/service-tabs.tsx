"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Service } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, cx } from "@/components/ui/primitives";

type Item = Service & { href: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services as tabs: the list on the left (a 3×2 grid of platform tiles on small
 * screens) selects which service the panel on the right describes. All panels
 * share one grid cell, so the panel keeps the height of the longest one and
 * nothing below it shifts when the selection changes.
 */
export function ServiceTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;

  const select = (i: number) => {
    const next = (i + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1),
      ArrowRight: () => select(active + 1),
      ArrowUp: () => select(active - 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(items.length - 1),
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8">
      <div
        role="tablist"
        aria-label="Services"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="reveal grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-1 lg:grid-rows-6 lg:gap-2.5"
      >
        {items.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={panelId(i)}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                "group relative isolate flex flex-col items-center gap-3 overflow-hidden rounded-[20px] border px-2 py-4 text-center transition-colors duration-500 ease-out-expo",
                "lg:grid lg:grid-cols-[2rem_auto_minmax(0,1fr)_auto] lg:items-center lg:gap-5 lg:rounded-[24px] lg:px-5 lg:py-[1.125rem] lg:text-left",
                on
                  ? "border-plum-600 bg-plum-600 text-sand-50"
                  : "border-ink/10 bg-sand-50/70 text-ink hover:border-plum-200 hover:bg-plum-100",
              )}
            >
              <span
                className={cx(
                  "hidden font-mono text-xs transition-colors duration-500 lg:block",
                  on ? "text-sand-300" : "text-ink-muted",
                )}
              >
                {pad(i + 1)}
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-[0_6px_16px_-8px_rgb(30_22_25/0.35)] lg:size-12">
                <Image src={s.icon} alt="" width={28} height={28} className="size-6 object-contain lg:size-7" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-medium leading-tight lg:hidden">{s.short}</span>
                <span className="hidden font-display text-[17px] font-semibold leading-snug tracking-[-0.02em] lg:block xl:text-lg">
                  {s.title}
                </span>
                <span
                  className={cx(
                    "mt-1 hidden font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-500 xl:block",
                    on ? "text-sand-300/80" : "text-ink-muted/80",
                  )}
                >
                  {s.pillars.map((p) => p.label).join(" · ")}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cx(
                  "hidden size-10 place-items-center rounded-full border transition-colors duration-500 lg:grid",
                  on ? "border-sand-300 bg-sand-300 text-plum-950" : "border-ink/15 text-ink/60 group-hover:border-plum-300",
                )}
              >
                <Icon name="arrowRight" className="size-4" strokeWidth={2} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="reveal grid rounded-[28px] bg-plum-950 p-2 text-sand-50 shadow-[0_40px_80px_-48px_rgb(23_16_20/0.9)] sm:rounded-[32px] sm:p-2.5">
        {items.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.slug}
              id={panelId(i)}
              role="tabpanel"
              aria-labelledby={tabId(i)}
              tabIndex={on ? 0 : -1}
              inert={!on}
              className={cx(
                "flex flex-col rounded-[22px] [grid-area:1/1] focus-visible:outline-offset-[-2px] sm:rounded-[26px]",
                "transition-[opacity,visibility] ease-out-expo",
                on ? "visible opacity-100 delay-100 duration-700" : "invisible opacity-0 duration-300",
              )}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-plum-800 sm:rounded-[24px] lg:aspect-[21/9]">
                {s.cover && (
                  <Image
                    src={s.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1404px) 740px, (min-width: 1024px) 54vw, 96vw"
                    className={cx(
                      "object-cover transition-[scale] duration-[1400ms] ease-out-expo",
                      on ? "scale-100" : "scale-[1.04]",
                    )}
                    style={{ objectPosition: s.cover.position }}
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-plum-950/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-sand-100 backdrop-blur-md sm:left-4 sm:top-4">
                  {pad(i + 1)} <span className="text-sand-100/45">/ {pad(items.length)}</span>
                </span>
              </div>

              <div className="grid flex-1 gap-8 px-4 pb-2 pt-7 sm:px-6 sm:pt-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:grid-cols-1 lg:gap-7 lg:px-7 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:gap-10">
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-sand-100/70 sm:text-base">{s.description}</p>
                </div>
                <ul className="self-start border-t border-sand-50/10 lg:grid lg:grid-cols-2 lg:gap-x-6 xl:block" aria-label="What's included">
                  {s.pillars.map((p) => (
                    <li
                      key={p.label}
                      className="flex items-baseline justify-between gap-4 border-b border-sand-50/10 py-3.5"
                    >
                      <span className="font-display text-base font-semibold">{p.label}</span>
                      <span className="text-right font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-sand-300/80">
                        {p.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex justify-end border-t border-sand-50/10 px-4 pb-3 pt-5 sm:px-6 lg:px-7 lg:pb-4">
                <ButtonLink href={s.href} tone="dark">
                  Explore Service
                  <span className="sr-only">: {s.title}</span>
                </ButtonLink>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
