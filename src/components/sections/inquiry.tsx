import { inquiry, links, site } from "@/content/site";
import { Icon, type IconName } from "@/components/ui/icon";
import { Accent, Container, Eyebrow, delay } from "@/components/ui/primitives";

const ways: { label: string; href: string; path: string; icon: IconName }[] = [
  { label: "Project Showcase", href: links.projects, path: "/project-showcase", icon: "grid" },
  { label: "Client Feedback", href: links.feedback, path: "/client-feedback", icon: "chat" },
];

export function Inquiry() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand-50 pb-16 sm:pb-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[36px] border border-sand-50/10 bg-plum-900 px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div aria-hidden="true" className="absolute -right-32 -top-48 -z-10 size-[560px] rounded-full bg-plum-600/50 blur-[130px]" />
          <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10 opacity-60" />

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end">
            <div className="reveal">
              <Eyebrow tone="dark">{inquiry.eyebrow}</Eyebrow>
              <h2
                id="contact-title"
                className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-sand-50"
              >
                Let&apos;s Build
                <br />
                <Accent tone="dark">Excellence.</Accent>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-sand-100/70">{inquiry.text}</p>
            </div>

            <div className="flex flex-col gap-3">
              {ways.map((w, i) => (
                <a
                  key={w.label}
                  href={w.href}
                  className="reveal group relative isolate flex items-center gap-5 overflow-hidden rounded-3xl border border-sand-50/10 bg-plum-950/40 p-5 transition-colors duration-500 hover:text-plum-950 sm:p-6"
                  style={delay(120 + i * 90)}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-sand-300 transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                  />
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl max-sm:hidden bg-sand-50/[0.06] text-sand-300 transition-colors duration-500 group-hover:bg-plum-950/10 group-hover:text-plum-950">
                    <Icon name={w.icon} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-sand-50 transition-colors duration-500 group-hover:text-plum-950">
                      {w.label}
                    </span>
                    <span className="block truncate font-mono text-xs text-sand-100/45 transition-colors duration-500 group-hover:text-plum-800">
                      {site.domain.toLowerCase()}
                      {w.path}
                    </span>
                  </span>
                  <span className="ml-auto grid size-11 shrink-0 place-items-center rounded-full border border-sand-50/15 text-sand-50 transition-all duration-500 ease-out-expo group-hover:-rotate-45 group-hover:border-plum-950 group-hover:bg-plum-950 group-hover:text-sand-300">
                    <Icon name="arrowRight" className="size-4" strokeWidth={2} />
                  </span>
                </a>
              ))}

              <blockquote className="reveal mt-6 border-l-2 border-sand-300/50 pl-5" style={delay(320)}>
                <p className="font-serif text-2xl italic leading-snug text-sand-200">“{inquiry.quote}”</p>
                <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-sand-100/50">
                  — {site.owner}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
