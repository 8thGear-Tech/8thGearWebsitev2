"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import type { ImpactReport, ReportImage, Stat, Tone } from "@/data/reports/types";

export const EASE = [0.16, 1, 0.3, 1] as const;

export const toneBg: Record<Tone, string> = {
  green: "bg-report-green",
  magenta: "bg-report-magenta",
  purple: "bg-report-purple",
};

export const toneText: Record<Tone, string> = {
  green: "text-report-green",
  magenta: "text-report-magenta",
  purple: "text-report-purple",
};

/** Sections land below the sticky site navbar and chapter bar when jumped to. */
export const SECTION = "scroll-mt-[calc(var(--banner-height,0px)+8.5rem)]";
export const CONTAINER = "mx-auto max-w-300 px-5 lg:px-8";

/** The report's cut-corner card shape. */
export const CUT_CORNER = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-balance text-4xl font-medium text-report-magenta lg:text-5xl">
      <Words text={children} />
    </h2>
  );
}

/** Text that arrives word by word. */
export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
    >
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <motion.span
            variants={{ hidden: { opacity: 0, y: "0.7em", rotate: 5 }, shown: { opacity: 1, y: 0, rotate: 0 } }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-block origin-bottom-left"
          >
            {word}
          </motion.span>
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Slides in from one side. The page clips sideways overflow, so this never adds a scrollbar. */
export function SlideIn({
  children,
  from,
  className,
  delay = 0,
}: {
  children: ReactNode;
  from: "left" | "right";
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from === "left" ? -56 : 56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Uncovers its contents from one side. The outer box is what gets watched: a fully
 * clipped element never counts as in view, so it could not trigger itself. A sliver stays
 * uncovered for the same reason: lazy images inside would otherwise not start loading.
 */
export function Wipe({ children, from, className }: { children: ReactNode; from: "left" | "right"; className?: string }) {
  const closed = from === "left" ? "inset(0% 99.5% 0% 0%)" : "inset(0% 0% 0% 99.5%)";
  return (
    <motion.div initial="closed" whileInView="open" viewport={{ once: true, amount: 0.25 }} className={className}>
      <motion.div
        variants={{ closed: { clipPath: closed }, open: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.1, ease: EASE }}
        className="h-full motion-reduce:[clip-path:none]!"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** A rule that draws itself from the left. */
export function DrawnLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: EASE, delay }}
      className={`origin-left ${className}`}
    />
  );
}

/**
 * Counts the first number in `value` up from zero when it scrolls into view, keeping
 * whatever surrounds it ("₦37.14M", "199 of 202"). Screen readers get the final text only.
 */
export function CountUp({ value, still = false }: { value: string; still?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const match = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!inView || still || reduceMotion || !match) return;

    const [, before, digits, after] = match;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const format = new Intl.NumberFormat("en-NG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const controls = animate(0, Number(digits.replaceAll(",", "")), {
      duration: 1.5,
      ease: EASE,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = `${before}${format.format(latest)}${after}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, still, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}

/** `compact` suits a half-width column, where three large naira figures would not fit. */
export function StatRow({ stats, tone, compact = false }: { stats: Stat[]; tone: Tone; compact?: boolean }) {
  if (stats.length === 0) return null;
  return (
    <dl className={`grid gap-y-6 sm:grid-flow-col ${compact ? "gap-x-7 sm:auto-cols-auto" : "gap-x-10 sm:auto-cols-fr"}`}>
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm leading-snug">{stat.label}</dt>
          <dd className={`font-heading text-4xl ${compact ? "lg:text-3xl xl:text-4xl" : "lg:text-5xl"} ${toneText[tone]}`}>
            <CountUp value={stat.value} still={stat.still} />
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

/** A photo that drifts slightly slower than the page. */
export function ParallaxImage({
  image,
  className = "",
  sizes,
  distance = 7,
}: {
  image: ReportImage;
  className?: string;
  sizes: string;
  /** How far the photo travels, as a percentage of its height. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : [`-${distance}%`, `${distance}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: 1 + (distance * 2) / 100 }} className="absolute inset-0">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}

export function DownloadButton({ pdf, className = "" }: { pdf: ImpactReport["pdf"]; className?: string }) {
  if (!pdf) return null;
  return (
    <motion.a
      href={pdf.href}
      download
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 px-6 py-3 font-heading font-medium ${className}`}
    >
      <motion.span variants={{ hover: { y: [0, 4, 0] } }} transition={{ duration: 0.5 }} aria-hidden>
        <FiDownload />
      </motion.span>
      Download PDF ({pdf.size})
    </motion.a>
  );
}
