"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { ImpactReport } from "@/data/reports/types";
import { EASE } from "./primitives";

// Nothing here starts out transparent, so the hero is readable before JavaScript has loaded.
export function ReportHero({ report, label, actions }: { report: ImpactReport; label?: string; actions: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = reduceMotion ? 0 : 1;
  const collageY = useTransform(scrollYProgress, [0, 1], ["0%", `${18 * drift}%`]);
  const yearY = useTransform(scrollYProgress, [0, 1], [0, -70 * drift]);
  const flowerRotate = useTransform(scrollYProgress, [0, 1], [0, 80 * drift]);

  return (
    <header ref={ref} className="relative isolate overflow-hidden bg-report-purple text-white">
      <div className="relative h-[46svh] min-h-75 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_82%,0_100%)] lg:h-[54svh]">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 1.6, ease: EASE }}
          style={{ y: collageY }}
          className="absolute inset-0"
        >
          <Image src={report.heroImage} alt="" fill preload sizes="100vw" className="object-cover object-top" />
        </motion.div>
      </div>

      <motion.div
        style={{ rotate: flowerRotate }}
        className="absolute -bottom-48 -right-40 -z-10 w-130 lg:-bottom-64 lg:-right-24 lg:w-190"
      >
        <Flower />
      </motion.div>

      <div className="mx-auto max-w-300 px-5 pb-14 lg:px-8 lg:pb-20">
        <h1>
          <span className="sr-only">{report.year} </span>
          {report.yearArt ? (
            <YearArt art={report.yearArt} y={yearY} />
          ) : (
            <motion.span
              style={{ y: yearY }}
              className="relative -mt-[0.62em] flex font-heading text-[clamp(6.5rem,25vw,19rem)] font-bold leading-[0.95] tracking-tight"
            >
              {[...report.year].map((digit, index) => (
                <YearDigit key={index} digit={digit} index={index} />
              ))}
            </motion.span>
          )}
          <motion.span
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="mt-3 block text-5xl font-medium lg:text-7xl"
          >
            {report.title}
            {label && <span className="mt-2 block text-2xl font-normal text-report-pink lg:text-3xl">{label}</span>}
          </motion.span>
        </h1>
        <motion.div initial={{ y: 40 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: EASE }}>
          <p className="mt-5 max-w-xl text-lg text-white/90 lg:text-xl">{report.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        </motion.div>
      </div>
    </header>
  );
}

/** The cover's own lettering. The digit faces are see-through, so the photos and colour show behind them. */
function YearArt({ art, y }: { art: NonNullable<ImpactReport["yearArt"]>; y: MotionValue<number> }) {
  const percent = (value: number, total: number) => `${(value / total) * 100}%`;
  return (
    <motion.span aria-hidden style={{ y }} className="relative block w-[clamp(16.5rem,63.75vw,48.5rem)]">
      <span className="relative -mt-[22%] block" style={{ aspectRatio: `${art.width} / ${art.height}` }}>
        {art.digits.map((digit, index) => (
          <motion.span
            key={digit.src}
            initial={{ y: 90, rotate: index % 2 ? 8 : -8 }}
            animate={{ y: 0, rotate: 0 }}
            whileHover={{ y: -10, rotate: index % 2 ? 2 : -2 }}
            transition={{ type: "spring", stiffness: 130, damping: 14, delay: 0.25 + index * 0.09 }}
            className="absolute block"
            style={{
              left: percent(digit.x, art.width),
              top: percent(digit.y, art.height),
              width: percent(digit.width, art.width),
            }}
          >
            {/* Already sized and compressed; resampling would blur the dot pattern. */}
            <Image
              src={digit.src}
              alt=""
              width={digit.width}
              height={digit.height}
              preload
              unoptimized
              draggable={false}
              className="h-auto w-full select-none"
            />
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}

/** Stand-in for reports without lettering art: a solid copy sits behind an outlined one. Hover to press it flat. */
function YearDigit({ digit, index }: { digit: string; index: number }) {
  return (
    <motion.span
      aria-hidden
      initial="hidden"
      animate="shown"
      whileHover="pressed"
      variants={{
        hidden: { y: 90, rotate: index % 2 ? 8 : -8 },
        shown: { y: 0, rotate: 0 },
      }}
      transition={{ type: "spring", stiffness: 130, damping: 14, delay: 0.25 + index * 0.09 }}
      className="relative inline-block select-none"
    >
      <span className="absolute left-0 top-0 translate-x-[0.045em] translate-y-[0.045em] text-report-magenta [-webkit-text-stroke:0.02em_var(--color-report-magenta)]">
        {digit}
      </span>
      <motion.span
        variants={{ shown: { x: 0, y: 0 }, pressed: { x: "0.045em", y: "0.045em" } }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        className="relative inline-block text-report-purple [-webkit-text-stroke:0.02em_#e0489f]"
      >
        {digit}
      </motion.span>
    </motion.span>
  );
}

const petals = [
  { angle: 0, size: 1, color: "#c4128f" },
  { angle: -62, size: 0.92, color: "#8a1c86" },
  { angle: -122, size: 0.78, color: "#3a1fa0" },
  { angle: 180, size: 0.66, color: "#0f8f86" },
  { angle: 134, size: 0.52, color: "#1fa267" },
  { angle: 98, size: 0.42, color: "#7fae25" },
  { angle: 68, size: 0.33, color: "#d99a1c" },
  { angle: 44, size: 0.25, color: "#cf3b2b" },
];

/** The petals of the 8thGear mark, opening one by one. */
function Flower() {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className="w-full opacity-35">
      {petals.map((petal, index) => (
        <g key={petal.angle} transform={`rotate(${petal.angle}) scale(${petal.size})`}>
          <motion.path
            d="M0 -8 C 14 -36 30 -52 30 -72 A 30 26 0 0 0 -30 -72 C -30 -52 -14 -36 0 -8 Z"
            fill={petal.color}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.08 }}
          />
        </g>
      ))}
    </svg>
  );
}
