"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { links, nav, site } from "@/content/site";
import { Icon, type IconName } from "@/components/ui/icon";
import { ButtonLink, SmartLink, cx } from "@/components/ui/primitives";
import { smoothScroll } from "@/components/ui/smooth-scroll";

const dock: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Projects", href: links.projects, icon: "grid" },
  { label: "Feedback", href: links.feedback, icon: "chat" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, y / max) : 0));
      setScrolled(y > 24);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    // The menu only exists below lg: close it if the viewport grows past that.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    // Keep keyboard focus in the header, menu and dock while the menu covers the page.
    const behind = [document.getElementById("main"), document.querySelector("body > footer")];

    document.body.style.overflow = "hidden";
    smoothScroll.stop();
    behind.forEach((el) => el?.setAttribute("inert", ""));
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      smoothScroll.start();
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-sand-300 px-5 py-3 text-sm font-medium text-plum-950 transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-sand-300 [transform:scaleX(var(--progress,0))]"
      />

      {/* Always visible while scrolling. */}
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
        <div
          className={cx(
            "mx-auto flex max-w-site items-center justify-between gap-4 rounded-full border py-2 pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
            scrolled || open
              ? "border-sand-50/10 bg-plum-950/90 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link href="/" className="shrink-0" aria-label={`${site.name} — Home`} onClick={close}>
            <Image
              src={site.logo.src}
              alt={site.name}
              width={113}
              height={37}
              loading="eager"
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {nav.slice(1).map((item) => (
                <li key={item.label}>
                  <SmartLink
                    href={item.href}
                    className="rounded-full px-3 py-2 font-display text-[14px] font-medium text-sand-100/70 transition-colors hover:bg-sand-50/[0.06] hover:text-sand-50 xl:px-3.5"
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href={links.feedback} tone="dark" className="py-1! pl-5! text-sm! max-sm:hidden">
              Client Feedback
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-sand-300 text-plum-950 transition-colors hover:bg-sand-100 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="size-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile / tablet menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        inert={!open}
        className={cx(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-plum-950/97 px-6 pb-32 pt-28 backdrop-blur-xl transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li
                key={item.label}
                className={cx(
                  "border-b border-sand-50/10 transition-[opacity,translate] duration-700 ease-out-expo",
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <SmartLink
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline gap-4 py-4 font-display text-3xl font-semibold tracking-[-0.03em] text-sand-50 sm:text-4xl"
                >
                  <span className="font-mono text-xs font-normal tracking-normal text-sand-300/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10">
          <ButtonLink href={links.feedback} tone="dark">
            Client Feedback
          </ButtonLink>
        </div>
      </div>

      {/* Mobile bottom dock (mirrors the original site's mobile bar) */}
      <nav
        aria-label="Quick links"
        className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-4 rounded-2xl border border-sand-50/10 bg-plum-900/90 p-1.5 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl md:hidden"
      >
        {dock.map((d) => (
          <SmartLink
            key={d.label}
            href={d.href}
            onClick={close}
            className="flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium text-sand-100/70 transition-colors hover:bg-sand-50/5 hover:text-sand-50"
          >
            <Icon name={d.icon} className="size-5" />
            {d.label}
          </SmartLink>
        ))}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex flex-col items-center gap-1 rounded-xl bg-sand-300 py-2 text-[11px] font-semibold text-plum-950"
        >
          <Icon name={open ? "close" : "menu"} className="size-5" strokeWidth={2} />
          {open ? "Close" : "Menu"}
        </button>
      </nav>
    </>
  );
}
