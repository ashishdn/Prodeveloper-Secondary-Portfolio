import Image from "next/image";
import Link from "next/link";
import { footer, links, site, trackRecord } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/primitives";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-sand-50/10 bg-plum-950 pb-28 pt-20 md:pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${site.name} — Home`} className="inline-block">
              <Image src={site.logo.src} alt={site.name} width={147} height={48} className="h-11 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs leading-relaxed text-sand-100/60">{site.tagline}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {trackRecord.promises.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-sand-50/12 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sand-300/80"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-sand-300">{col.title}</h2>
              <ul className="mt-6 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="inline-block text-[15px] leading-snug text-sand-100/65 transition-colors duration-300 hover:text-sand-50"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-sand-50/10 pt-8 text-sm text-sand-100/50 md:flex-row md:items-center md:justify-between">
          <p>{site.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={links.privacy} className="transition-colors hover:text-sand-50">
              Privacy Policy
            </a>
            <a href={links.terms} className="transition-colors hover:text-sand-50">
              Terms &amp; Conditions
            </a>
            <a href="#main" className="group inline-flex items-center gap-2.5 transition-colors hover:text-sand-50">
              Back to top
              <span className="grid size-9 place-items-center rounded-full border border-sand-50/15 transition-colors duration-300 group-hover:border-sand-300 group-hover:bg-sand-300 group-hover:text-plum-950">
                <Icon name="arrowUp" className="size-4" strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
