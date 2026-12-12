import type { CSSProperties } from "react";
import Image from "next/image";
import { links, work, type Project } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { Accent, ButtonLink, Container, SectionHeading, cx } from "@/components/ui/primitives";

/*
 * "Catalogue plates": the first project is a full-width featured plate (overview
 * strip + large browser window), the rest sit three across. Each plate shows the
 * project's full-page screenshot in a browser window; hovering (or focusing the
 * link) scrolls the page inside the window. Layout and motion live in
 * globals.css under "Selected Works plates".
 */

const host = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : undefined);
const pad = (n: number) => String(n).padStart(2, "0");

const CARD_SIZES = "(min-width: 1404px) 400px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw";
const FEATURED_SIZES = "(min-width: 1404px) 800px, (min-width: 1024px) 58vw, (min-width: 768px) 46vw, 92vw";

function ArrowDisc() {
  return (
    <span className="plate-arrow" aria-hidden="true">
      <span className="plate-arrow-fill" />
      <Icon name="arrowUpRight" className="plate-arrow-a" strokeWidth={2} />
      <Icon name="arrowUpRight" className="plate-arrow-b" strokeWidth={2} />
    </span>
  );
}

function Plate({ project, index, total }: { project: Project; index: number; total: number }) {
  const featured = index === 0;
  const domain = host(project.url);
  const { src, width, height } = project.image;
  const ratio = height / width;
  const style = {
    "--ratio": ratio.toFixed(3),
    // Share of the page the featured window shows at once (its viewport is ~0.585 as tall as wide).
    "--view": (0.585 / ratio).toFixed(3),
    "--d": `${featured ? 0 : (index - 1) * 110}ms`,
  } as CSSProperties;
  const plainName = project.name.replace(/­/g, "");

  return (
    <li className={cx("plate reveal", featured && "plate-featured", domain && "plate-live")} style={style}>
      <div className="plate-frame">
        <div className="plate-glow" aria-hidden="true" />
        <div className="plate-tex" aria-hidden="true" />

        {featured && (
          <div className="plate-mini-zone" aria-hidden="true">
            <div className="plate-mini" style={{ aspectRatio: `${width} / ${height}` }}>
              <Image src={src} alt="" width={width} height={height} sizes="180px" />
              <span className="plate-mini-view" />
            </div>
          </div>
        )}

        <div className="plate-window">
          <div className="plate-bar" aria-hidden="true">
            <span className="plate-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="plate-addr">{domain ?? plainName.toLowerCase()}</span>
            <span />
          </div>
          <div className="plate-view">
            <Image
              className="plate-shot"
              src={src}
              alt={`${plainName} website, full-page screenshot`}
              width={width}
              height={height}
              sizes={featured ? FEATURED_SIZES : CARD_SIZES}
            />
            <span className="plate-thumb" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="plate-head">
        <p className="plate-idx" aria-hidden="true">
          <span>
            {pad(index + 1)}
            <span className="plate-idx-total"> / {pad(total)}</span>
          </span>
          {featured && <span className="plate-chip">Featured</span>}
        </p>
        {domain && <ArrowDisc />}
        <h3 className="plate-title">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.name}
              <span className="sr-only"> (opens {domain} in a new tab)</span>
            </a>
          ) : (
            project.name
          )}
        </h3>
      </div>

      <ul className="plate-tags" aria-label="Tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <p className="plate-stack">
        <b>Stack</b>
        <span>
          {project.stack.map((item, i) => (
            <span key={item}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <span className="whitespace-nowrap">{item}</span>
              {i < project.stack.length - 1 && <span className="sr-only">,</span>}
            </span>
          ))}
        </span>
      </p>

      {featured && domain && (
        <span className="plate-pill" aria-hidden="true">
          <span className="plate-pill-sweep" />
          Visit live site
          <span className="plate-pill-dot">
            <Icon name="arrowRight" className="size-4" strokeWidth={2} />
          </span>
        </span>
      )}
    </li>
  );
}

export function Work() {
  const total = work.items.length;
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-plum-950 py-28 sm:py-36">
      <Container>
        <SectionHeading
          id="work-title"
          tone="dark"
          eyebrow={work.eyebrow}
          title={
            <>
              Selected <Accent tone="dark">Works.</Accent>
            </>
          }
          action={
            <ButtonLink href={links.projects} tone="dark">
              View All Projects
            </ButtonLink>
          }
        />
        <ol role="list" className="plates">
          {work.items.map((p, i) => (
            <Plate key={p.name} project={p} index={i} total={total} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
