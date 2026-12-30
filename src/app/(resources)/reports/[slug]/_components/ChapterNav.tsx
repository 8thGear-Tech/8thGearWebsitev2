"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import type { ImpactReport } from "@/data/reports/types";

/** Sticks under the site navbar: shows reading progress and the chapter in view. */
export function ChapterNav({ chapters, pdf }: { chapters: { id: string; label: string }[]; pdf: ImpactReport["pdf"] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of chapters) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [chapters]);

  // Keep the current chapter visible on narrow screens. Scrolls the bar only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (!list || !link) return;
    list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const jumpTo = (event: MouseEvent, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Report chapters"
      className="sticky top-[calc(var(--banner-height,0px)+5.375rem)] z-[900] border-b border-report-ink/10 bg-white"
    >
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-report-magenta" />
      <div className="mx-auto flex max-w-350 items-center gap-3 px-3">
        <ul ref={listRef} className="scrollbar-none relative flex flex-1 overflow-x-auto xl:justify-center">
          {chapters.map(({ id, label }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                onClick={(event) => jumpTo(event, id)}
                aria-current={active === id ? "location" : undefined}
                className={`relative block px-3 py-3 font-heading text-sm transition-colors ${
                  active === id ? "text-white" : "text-report-ink/75 hover:text-report-magenta"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="active-chapter"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-x-0 inset-y-1.5 bg-report-purple"
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        {pdf && (
          <a
            href={pdf.href}
            download
            aria-label="Download the report as a PDF"
            className="flex shrink-0 items-center gap-2 bg-report-magenta px-3 py-2 font-heading text-sm font-medium text-white transition-colors hover:bg-report-purple"
          >
            <FiDownload aria-hidden /> PDF
          </a>
        )}
      </div>
    </nav>
  );
}
