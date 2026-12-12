import Link from "next/link";
import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./icon";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export type Tone = "light" | "dark";

/** Delay helper for staggered `.reveal` elements. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-site px-5 sm:px-8", className)}>{children}</div>;
}

/** Internal paths use next/link; absolute URLs use a plain anchor. */
export function SmartLink({
  href,
  external,
  children,
  ...rest
}: { href: string; external?: boolean; children: ReactNode } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

export function Eyebrow({ tone = "light", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em]",
        tone === "dark" ? "text-sand-300" : "text-plum-600",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Serif-italic accent used inside display headings. */
export function Accent({ tone = "light", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <em
      className={cx(
        "font-serif font-normal italic tracking-[-0.01em]",
        tone === "dark" ? "text-sand-300" : "text-plum-600",
      )}
    >
      {children}
    </em>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  action,
  actionEnd,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  action?: ReactNode;
  /** On wide screens, put the description and the action side by side, the action at the far right. */
  actionEnd?: boolean;
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cx(
        "mb-14 flex flex-col gap-8 md:mb-20",
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
      )}
    >
      <div className={cx("reveal max-w-3xl", centered && "flex flex-col items-center")}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={cx(
            "mt-5 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]",
            tone === "dark" ? "text-sand-50" : "text-ink",
          )}
        >
          {title}
        </h2>
      </div>
      {(description || action) && (
        <div
          className={cx(
            "reveal flex max-w-md flex-col gap-6",
            centered ? "items-center" : "items-start",
            actionEnd && !centered && "lg:max-w-none lg:flex-row lg:items-end lg:gap-12 xl:gap-16",
          )}
          style={delay(120)}
        >
          {description && (
            <p
              className={cx(
                "text-lg leading-relaxed",
                tone === "dark" ? "text-sand-100/65" : "text-ink-muted",
                actionEnd && "lg:max-w-sm",
              )}
            >
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary";

/**
 * Pill button with a circular icon that turns on hover and a colour sweep.
 * `tone` is the background the button sits on.
 */
export function ButtonLink({
  href,
  children,
  tone = "light",
  variant = "primary",
  icon = "arrowRight",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  variant?: ButtonVariant;
  icon?: IconName;
  external?: boolean;
  className?: string;
}) {
  const styles = {
    "light-primary": {
      base: "bg-plum-600 text-sand-50",
      sweep: "bg-plum-800",
      dot: "bg-sand-50 text-plum-700",
    },
    "dark-primary": {
      base: "bg-sand-300 text-plum-950",
      sweep: "bg-sand-50",
      dot: "bg-plum-950 text-sand-200",
    },
    "light-secondary": {
      base: "border border-ink/15 text-ink hover:text-sand-50",
      sweep: "bg-ink",
      dot: "bg-ink/5 text-ink group-hover:bg-sand-50/15 group-hover:text-sand-50",
    },
    "dark-secondary": {
      base: "border border-sand-50/20 text-sand-50 hover:text-plum-950",
      sweep: "bg-sand-100",
      dot: "bg-sand-50/10 text-sand-50 group-hover:bg-plum-950/10 group-hover:text-plum-950",
    },
  }[`${tone}-${variant}`];

  return (
    <SmartLink
      href={href}
      external={external}
      className={cx(
        "group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full py-1.5 pl-6 pr-1.5 font-display text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-500",
        styles.base,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-0 -z-10 translate-y-full rounded-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0",
          styles.sweep,
        )}
      />
      {children}
      <span
        className={cx(
          // Tailwind v4's rotate-* sets the `rotate` property, so that is what must transition.
          "grid size-9 place-items-center rounded-full transition-[rotate,background-color,color] duration-500 ease-out-expo group-hover:-rotate-45",
          styles.dot,
        )}
      >
        <Icon name={icon} className="size-4" strokeWidth={2} />
      </span>
    </SmartLink>
  );
}

/** Infinite horizontal marquee. Content is rendered twice; the copy is hidden from assistive tech. */
export function Marquee({
  children,
  reverse,
  duration = 40,
  className,
  label,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div className={cx("marquee marquee-mask overflow-hidden", className)} aria-label={label} role={label ? "region" : undefined}>
      <div
        className="marquee-track flex w-max animate-marquee"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : "normal" } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
