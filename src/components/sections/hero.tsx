import type { CSSProperties } from "react";
import Image from "next/image";
import { hero, links, rating, services, site, testimonials } from "@/content/site";
import { Icon, Stars } from "@/components/ui/icon";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { HeroEditor } from "./hero-editor";

/** The pipeline reuses the Next.js service's own four stages. */
const pipeline = services.items
  .find((s) => s.slug === "full-stack-web-application-development-next-js")!
  .pillars.map((p) => p.label);

/** Progress ring for a percentage stat; draws in once on load. */
function Ring({ value }: { value: number }) {
  const r = 20;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-11 shrink-0 -rotate-90 sm:size-12">
      <circle cx="24" cy="24" r={r} fill="none" stroke="currentColor" strokeWidth="3" className="text-sand-50/10" />
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        className="animate-ring text-sand-300"
        style={{ "--ring-from": c, "--ring-to": c * (1 - value / 100) } as CSSProperties}
      />
    </svg>
  );
}

/** Check seal for a non-numeric stat. */
function Seal() {
  return (
    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-sand-300/40 bg-sand-300/10 text-sand-300 sm:size-12">
      <Icon name="check" className="size-5" strokeWidth={2.4} />
    </span>
  );
}

export function Hero() {
  const avatars = testimonials.items.filter((t) => t.avatar);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-plum-950 pb-24 pt-36 sm:pt-44 lg:flex lg:min-h-[min(100svh,980px)] lg:items-center lg:pb-28"
    >
      <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -left-48 -top-48 -z-10 size-[680px] rounded-full bg-plum-600/40 blur-[150px]" />
      <div aria-hidden="true" className="absolute -right-40 top-1/3 -z-10 size-[460px] rounded-full bg-sand-300/[0.07] blur-[130px]" />

      <Container className="grid grid-cols-1 items-center gap-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <span className="inline-flex animate-fade-up items-center gap-3 rounded-full border border-sand-50/12 bg-sand-50/[0.04] py-1.5 pl-2 pr-4 text-sm text-sand-100/80">
            <span className="grid size-6 place-items-center rounded-full bg-sand-300 text-plum-950">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-plum-950" />
            </span>
            {hero.eyebrow}
          </span>

          <h1
            id="hero-title"
            className="mt-8 font-display text-[clamp(2.6rem,9vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-sand-50 lg:text-[clamp(3.5rem,5.2vw,5rem)]"
          >
            <span className="line-mask">
              <span className="block animate-rise">
                {hero.titleTop}{" "}
                <em className="pr-[0.06em] font-serif font-normal italic tracking-[-0.01em] text-sand-300">
                  {hero.titleAccent}
                </em>
              </span>
            </span>
            <span className="line-mask">
              <span className="block animate-rise [animation-delay:110ms]">{hero.titleBottom}</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl animate-lift text-lg leading-relaxed text-sand-100/70 [animation-delay:250ms] sm:text-xl">
            <strong className="font-semibold text-sand-50">{hero.introName}</strong>
            {hero.intro}
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:350ms]">
            <ButtonLink href={links.projects} tone="dark">
              Project Showcase
            </ButtonLink>
            <ButtonLink href={links.feedback} tone="dark" variant="secondary" icon="arrowUpRight">
              Client Feedback
            </ButtonLink>
          </div>

          <div className="mt-12 flex animate-fade-up items-center gap-4 [animation-delay:450ms]">
            <div className="flex shrink-0 -space-x-3">
              {avatars.map((t) => (
                <Image
                  key={t.name}
                  src={t.avatar!}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 rounded-full border-2 border-plum-950 object-cover"
                />
              ))}
            </div>
            <div className="text-sm leading-snug">
              <div className="flex items-center gap-2">
                <Stars className="text-sand-300" />
                <span className="font-semibold text-sand-50">{rating.score}</span>
              </div>
              <p className="text-sand-100/55">
                {rating.label} · {rating.reviews}
              </p>
            </div>
          </div>
        </div>

        {/* Visual: an editor window with a build pipeline and two result tiles. No images. */}
        <div className="relative mx-auto w-full max-w-[540px] animate-fade-up [animation-delay:300ms] lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 -top-10 -z-10 h-56 rounded-full bg-plum-600/45 blur-[90px]"
          />
          <div className="relative rounded-[30px] border border-sand-50/10 bg-plum-900/55 p-2 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.85)] backdrop-blur-md">
            {/* A single hairline of light along the top edge. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-12 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(221_210_191/0.55),transparent)]"
            />
            <div className="overflow-hidden rounded-[23px] border border-sand-50/[0.06] bg-plum-950/90">
              <div className="flex items-center gap-3 border-b border-sand-50/[0.06] py-3 pl-5 pr-3">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-sand-300/45" />
                  <span className="size-2.5 rounded-full bg-sand-300/25" />
                  <span className="size-2.5 rounded-full bg-sand-300/15" />
                </span>
                <span
                  aria-hidden="true"
                  className="ml-2 hidden items-center gap-2 rounded-lg border border-sand-50/[0.08] bg-sand-50/[0.04] px-2.5 py-1 font-mono text-[11px] text-sand-100/70 min-[420px]:inline-flex"
                >
                  <span className="size-1.5 rounded-full bg-sand-300" />
                  developer.ts
                </span>
                <span className="ml-auto truncate rounded-full bg-sand-50/[0.04] px-3 py-1 font-mono text-[11px] text-sand-100/50">
                  {site.domain}
                </span>
              </div>
              <span className="sr-only">{hero.code.join(" ")}</span>
              <HeroEditor steps={pipeline} />
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              {hero.stats.map((s) => {
                const pct = s.value.endsWith("%") ? Number.parseFloat(s.value) : null;
                return (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 rounded-[20px] border border-sand-50/[0.06] bg-plum-950/60 p-3.5 sm:gap-4 sm:p-5"
                  >
                    {pct !== null ? <Ring value={pct} /> : <Seal />}
                    <div className="min-w-0">
                      <p className="font-display text-2xl font-semibold leading-none tracking-[-0.04em] text-sand-50 sm:text-[2rem]">
                        {s.value}
                      </p>
                      <p className="mt-2 font-mono text-[9.5px] uppercase leading-snug tracking-[0.14em] text-sand-100/50 sm:text-[10.5px] sm:tracking-[0.16em]">
                        {s.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute -bottom-14 -left-2 flex items-center gap-3 rounded-2xl border border-sand-50/10 bg-plum-800/95 py-3 pl-3 pr-5 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.75)] backdrop-blur-md sm:-left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-sand-300 text-plum-950">
              <Icon name="sparkle" className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold text-sand-50">7 Years</p>
              <p className="text-xs text-sand-100/60">Innovation &amp; Experience</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
