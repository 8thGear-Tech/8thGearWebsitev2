"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ImpactReport } from "@/data/reports/types";
import { DownloadButton, EASE } from "./primitives";

// Nothing here starts out transparent, so the hero is readable before JavaScript has loaded.
export function ReportHero({ report }: { report: ImpactReport }) {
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

      <motion.div style={{ rotate: flowerRotate }} className="absolute -bottom-48 -right-40 -z-10 w-130 lg:-bottom-64 lg:-right-24 lg:w-190">
        <Flower />
      </motion.div>

      <div className="mx-auto max-w-300 px-5 pb-14 lg:px-8 lg:pb-20">
        <h1>
          <motion.span
            style={{ y: yearY }}
            className="relative -mt-[0.62em] flex font-heading text-[clamp(6.5rem,25vw,19rem)] font-bold leading-[0.95] tracking-tight"
          >
            <span className="sr-only">{report.year} </span>
            {[...report.year].map((digit, index) => (
              <YearDigit key={index} digit={digit} index={index} />
            ))}
          </motion.span>
          <motion.span
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="mt-3 block text-5xl font-medium lg:text-7xl"
          >
            {report.title}
          </motion.span>
        </h1>
        <motion.div
          initial={{ y: 40 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        >
          <p className="mt-5 max-w-xl text-lg text-white/90 lg:text-xl">{report.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <DownloadButton pdf={report.pdf} className="bg-white text-report-purple" />
            <a
              href="#welcome"
              className="border border-white/60 px-6 py-3 font-heading font-medium transition-colors hover:bg-white/10"
            >
              Start reading
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

/** The cover's outlined 3D numerals: a solid copy sits behind an outlined one. Hover to press it flat. */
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
