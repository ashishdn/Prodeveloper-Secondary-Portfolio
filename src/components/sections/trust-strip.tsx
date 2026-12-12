import { industries, rating } from "@/content/site";
import { Stars } from "@/components/ui/icon";
import { Container, Marquee } from "@/components/ui/primitives";

export function TrustStrip() {
  return (
    <div className="border-y border-sand-50/10 bg-plum-950 py-8">
      <Container className="flex flex-col items-stretch gap-6 md:flex-row md:items-center md:gap-12">
        <div className="flex shrink-0 items-center justify-center gap-4 md:justify-start">
          <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-sand-50">{rating.score}</p>
          <div className="text-sm leading-snug">
            <Stars className="text-sand-300" />
            <p className="text-sand-100/55">{rating.reviews}</p>
          </div>
          <span className="ml-2 hidden h-10 w-px bg-sand-50/10 md:block" aria-hidden="true" />
          <p className="hidden font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-sand-100/45 md:block">
            Industries
            <br />
            We Serve
          </p>
        </div>
        <Marquee label="Industries we serve" duration={55} className="min-w-0 flex-1">
          {industries.map((name) => (
            <span
              key={name}
              className="flex items-center gap-8 pr-8 font-display text-xl font-medium tracking-[-0.02em] text-sand-100/45 whitespace-nowrap"
            >
              {name}
              <span className="text-sand-300/50" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </Container>
    </div>
  );
}
