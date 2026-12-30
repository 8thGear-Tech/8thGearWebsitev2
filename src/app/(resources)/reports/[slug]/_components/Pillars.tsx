"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import type { Pillar } from "@/data/reports/types";
import { CONTAINER, EASE, SECTION, toneBg, Words } from "./primitives";

// The temple goes up in building order: ground, then pillars one by one, then the roof.
const FIRST_PILLAR = 0.35;
const PILLAR_GAP = 0.14;
const ROOF = FIRST_PILLAR + PILLAR_GAP * 4 + 0.15;

const ground: Variants = {
  hidden: { scaleX: 0 },
  built: (delay: number) => ({ scaleX: 1, transition: { duration: 0.7, ease: EASE, delay } }),
};
const column: Variants = {
  hidden: { y: "102%" },
  built: (index: number) => ({
    y: 0,
    transition: { type: "spring", stiffness: 85, damping: 15, delay: FIRST_PILLAR + index * PILLAR_GAP },
  }),
};
const roof: Variants = {
  hidden: { opacity: 0, y: -110, rotate: -2 },
  built: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 130, damping: 13, delay: ROOF } },
};

const details: Variants = { closed: {}, open: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } };
const detail: Variants = {
  closed: { opacity: 0, x: -24 },
  open: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

/**
 * The report's temple diagram. Choosing a pillar widens it to show what it covers.
 * `chapterBase` is the page holding the chapters, or empty when they are on this one.
 */
export function Pillars({ pillars, vision, chapterBase = "" }: { pillars: Pillar[]; vision: string; chapterBase?: string }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="pillars" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <h2 className="text-4xl font-bold leading-tight text-report-purple lg:text-6xl lg:leading-tight">
          <Words text="Four pillars," />{" "}
          <span className="block text-report-magenta">
            <Words text="One vision" delay={0.2} />
          </span>
        </h2>

        <motion.div initial="hidden" whileInView="built" viewport={{ once: true, amount: 0.15 }} className="mt-12">
          <motion.div variants={roof}>
            <div className="flex h-24 items-end justify-center bg-report-purple pb-3 font-heading text-lg font-medium text-white [clip-path:polygon(50%_0,100%_100%,0_100%)] lg:h-36 lg:pb-5">
              Our vision
            </div>
            <p className="text-balance bg-report-magenta px-6 py-6 text-center font-heading text-lg font-medium text-white lg:text-xl">
              <Words text={vision} delay={ROOF + 0.2} />
            </p>
          </motion.div>

          <div className="mt-3 flex flex-col gap-3 md:h-110 md:flex-row">
            {pillars.map((pillar, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={pillar.id}
                  className={`overflow-hidden transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none md:min-w-0 md:basis-0 ${
                    isOpen ? "md:grow-[2.4]" : "md:grow"
                  }`}
                >
                  <motion.div
                    variants={column}
                    custom={index}
                    className={`relative h-full overflow-hidden text-white ${toneBg[pillar.tone]}`}
                  >
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{ opacity: isOpen ? 0.14 : 0, y: isOpen ? "0%" : "35%", rotate: isOpen ? 0 : 12 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="pointer-events-none absolute -bottom-[0.14em] right-[0.05em] hidden font-heading text-[17rem] font-medium leading-none md:block"
                    >
                      {index + 1}
                    </motion.span>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${pillar.id}-summary`}
                        onClick={() => setOpen(index)}
                        onMouseEnter={() => setOpen(index)}
                        className="relative flex w-full items-center gap-4 p-5 text-left focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white md:block md:p-6"
                      >
                        <motion.span
                          initial={false}
                          animate={{ scale: isOpen ? 1.12 : 1 }}
                          transition={{ type: "spring", stiffness: 320, damping: 14 }}
                          className="block origin-left font-heading text-4xl md:text-6xl"
                        >
                          0{index + 1}
                        </motion.span>
                        <span className="block font-heading text-lg font-medium leading-snug md:mt-5">{pillar.title}</span>
                      </button>
                    </h3>
                    <motion.div
                      id={`${pillar.id}-summary`}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="relative overflow-hidden"
                      inert={!isOpen}
                    >
                      <motion.div
                        initial={false}
                        variants={details}
                        animate={isOpen ? "open" : "closed"}
                        className="px-5 pb-6 md:w-88 md:max-w-[80vw] md:px-6"
                      >
                        <motion.p variants={detail} className="leading-relaxed">
                          {pillar.summary}
                        </motion.p>
                        <motion.div variants={detail} className="mt-5">
                          <Link
                            href={`${chapterBase}#${pillar.id}`}
                            className="group inline-flex items-center gap-2 border-b border-white pb-1 font-heading font-medium"
                          >
                            Read this chapter
                            <FiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1.5" />
                          </Link>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
          <motion.div variants={ground} custom={0.15} className="mt-3 h-4 bg-report-purple" />
          <motion.div variants={ground} custom={0} className="h-5 bg-report-ink" />
        </motion.div>
      </div>
    </section>
  );
}
