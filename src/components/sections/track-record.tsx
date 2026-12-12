import Image from "next/image";
import { links, site, trackRecord } from "@/content/site";
import { Counter } from "@/components/ui/counter";
import { Icon } from "@/components/ui/icon";
import { Accent, ButtonLink, Container, Eyebrow, SectionHeading, cx, delay } from "@/components/ui/primitives";
import { WordReveal } from "./word-reveal";

const statStyles = [
  "bg-sand-300 text-plum-950 border-sand-300",
  "bg-plum-600 text-sand-50 border-plum-600",
  "bg-plum-900 text-sand-50 border-sand-50/10",
  "bg-plum-900 text-sand-50 border-sand-50/10",
];

export function TrackRecord() {
  const { story, stats } = trackRecord;
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-plum-950 py-28 sm:py-36">
      <div aria-hidden="true" className="absolute -right-40 top-20 size-[520px] rounded-full bg-plum-600/25 blur-[140px]" />
      <Container className="relative">
        <SectionHeading
          id="about-title"
          tone="dark"
          eyebrow={trackRecord.eyebrow}
          title={
            <>
              Delivering <Accent tone="dark">Pure Excellence.</Accent>
            </>
          }
        />

        <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <WordReveal
            text={`“${trackRecord.quote}”`}
            className="max-w-5xl font-display text-[clamp(1.65rem,3.6vw,3.25rem)] font-medium leading-[1.18] tracking-[-0.03em]"
          />
          <ul className="flex gap-2 lg:flex-col lg:items-end" aria-label="Disciplines">
            {trackRecord.disciplines.map((d) => (
              <li
                key={d}
                className="rounded-full border border-sand-50/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-sand-300"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(236px,auto)] lg:grid-cols-4">
          {/* Portrait */}
          <figure className="reveal relative min-h-[420px] overflow-hidden rounded-[28px] border border-sand-50/10 bg-plum-900 md:col-span-2 lg:row-span-2 lg:min-h-0">
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.owner}`}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[50%_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
              <span className="rounded-2xl bg-sand-100 px-4 py-1 font-serif text-4xl italic text-plum-700">
                {site.owner}
              </span>
              <span className="rounded-full border border-sand-50/20 bg-plum-950/50 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-sand-100/80 backdrop-blur-md">
                {site.domain}
              </span>
            </figcaption>
          </figure>

          {/* Story */}
          <div
            className="reveal flex flex-col justify-between gap-6 rounded-[28px] border border-sand-50/10 bg-plum-900/70 p-7 sm:p-8 md:col-span-2"
            style={delay(100)}
          >
            <div>
              <Eyebrow tone="dark">{story.eyebrow}</Eyebrow>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-sand-50 sm:text-[1.75rem]">
                {story.title}
              </h3>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-[15px] leading-relaxed text-sand-100/65">{story.text}</p>
              <ButtonLink href={links.about} tone="dark" variant="secondary" icon="arrowUpRight" className="shrink-0 self-start">
                About Us
              </ButtonLink>
            </div>
          </div>

          {/* Stats */}
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={cx(
                "reveal flex min-h-[200px] flex-col justify-between rounded-[28px] border p-7",
                statStyles[i],
              )}
              style={delay(150 + i * 70)}
            >
              <span className={cx("font-mono text-xs", i === 0 ? "text-plum-700" : "text-sand-300/80")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-display text-[clamp(3rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.06em]">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className={cx("mt-2 text-sm font-medium", i === 0 ? "text-plum-800" : "text-sand-50")}>{s.label}</p>
                {"note" in s && s.note && (
                  <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-sand-300/70">
                    {s.note}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Promises */}
          <div
            className="reveal flex flex-col justify-center gap-4 rounded-[28px] border border-sand-50/10 bg-plum-900/40 p-7 md:col-span-2"
            style={delay(400)}
          >
            {trackRecord.promises.map((p) => (
              <p key={p} className="flex items-center gap-4 font-display text-xl font-medium tracking-[-0.02em] text-sand-50 sm:text-2xl">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand-300 text-plum-950">
                  <Icon name="check" className="size-4" strokeWidth={2.5} />
                </span>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
