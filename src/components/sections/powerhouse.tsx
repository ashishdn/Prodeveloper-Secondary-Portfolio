import Image from "next/image";
import { powerhouse, type Tech } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { Accent, Container, Marquee, SectionHeading, cx, delay } from "@/components/ui/primitives";

function LogoTile({ tech }: { tech: Tech }) {
  return (
    <span className="group/logo relative mx-2 flex flex-col items-center sm:mx-2.5">
      <span className="grid h-[72px] w-[104px] place-items-center rounded-[22px] border border-ink/8 bg-white shadow-[0_10px_24px_-16px_rgb(30_22_25/0.4)] transition-[border-color,box-shadow] duration-300 group-hover/logo:border-plum-600/35 group-hover/logo:shadow-[0_14px_30px_-16px_rgb(83_55_66/0.5)] sm:h-[88px] sm:w-[128px] sm:rounded-[26px]">
        <Image
          src={tech.logo}
          alt={tech.name}
          width={tech.wordmark ? 100 : 44}
          height={tech.wordmark ? 100 : 44}
          className={cx(
            "opacity-80 grayscale transition-[filter,opacity] duration-500 group-hover/logo:opacity-100 group-hover/logo:grayscale-0",
            tech.wordmark ? "h-9 w-[84px] object-cover sm:h-11 sm:w-[100px]" : "size-9 object-contain sm:size-11",
          )}
        />
      </span>
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-medium text-sand-50 opacity-0 transition-all duration-300 group-hover/logo:translate-y-0 group-hover/logo:opacity-100">
        {tech.name}
      </span>
    </span>
  );
}

export function Powerhouse() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="on-light overflow-hidden bg-sand-100 py-28 text-ink sm:py-36">
      <Container>
        <SectionHeading
          id="stack-title"
          align="center"
          eyebrow={powerhouse.eyebrow}
          title={
            <>
              Built with <Accent>Excellence.</Accent>
            </>
          }
        />
      </Container>

      <div className="reveal flex flex-col">
        {powerhouse.rows.map((row, i) => (
          <Marquee
            key={i}
            reverse={i === 1}
            duration={70}
            className="pb-2 pt-11"
            label={i === 0 ? "Technologies and platforms" : undefined}
          >
            {row.map((tech) => (
              <LogoTile key={tech.name} tech={tech} />
            ))}
          </Marquee>
        ))}
      </div>

      <Container className="mt-20 grid gap-4 md:grid-cols-3">
        {powerhouse.features.map((f, i) => (
          <div
            key={f.title}
            className="reveal group rounded-[28px] border border-ink/8 bg-white p-8 transition-[border-color,box-shadow] duration-300 hover:border-plum-600/25 hover:shadow-[0_30px_60px_-30px_rgb(83_55_66/0.5)]"
            style={delay(i * 90)}
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-plum-600 text-sand-50 transition-colors duration-300 group-hover:bg-plum-700">
              <Icon name={f.icon} className="size-6" />
            </span>
            <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.03em]">{f.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">{f.text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
