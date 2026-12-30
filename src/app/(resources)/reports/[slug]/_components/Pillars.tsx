"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import type { Pillar } from "@/data/reports/types";
import { CONTAINER, EASE, SECTION, toneBg } from "./primitives";

/** The report's temple diagram. Choosing a pillar widens it to show what it covers. */
export function Pillars({ pillars, vision }: { pillars: Pillar[]; vision: string }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="pillars" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <h2 className="text-4xl font-bold leading-tight text-report-purple lg:text-6xl lg:leading-tight">
          Four pillars, <span className="block text-report-magenta">One vision</span>
        </h2>

        <div className="mt-12">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          >
            <div className="flex h-24 items-end justify-center bg-report-purple pb-3 font-heading text-lg font-medium text-white [clip-path:polygon(50%_0,100%_100%,0_100%)] lg:h-36 lg:pb-5">
              Our vision
            </div>
            <p className="text-balance bg-report-magenta px-6 py-6 text-center font-heading text-lg font-medium text-white lg:text-xl">
              {vision}
            </p>
          </motion.div>

          <div className="mt-3 flex flex-col gap-3 md:h-110 md:flex-row">
            {pillars.map((pillar, index) => {
              const isOpen = open === index;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
                  className={`relative overflow-hidden text-white transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none md:min-w-0 md:basis-0 ${toneBg[pillar.tone]} ${
                    isOpen ? "md:grow-[2.4]" : "md:grow"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${pillar.id}-summary`}
                      onClick={() => setOpen(index)}
                      onMouseEnter={() => setOpen(index)}
                      className="flex w-full items-center gap-4 p-5 text-left focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white md:block md:p-6"
                    >
                      <span className="font-heading text-4xl md:block md:text-6xl">0{index + 1}</span>
                      <span className="block font-heading text-lg font-medium leading-snug md:mt-5">{pillar.title}</span>
                    </button>
                  </h3>
                  <motion.div
                    id={`${pillar.id}-summary`}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                    inert={!isOpen}
                  >
                    <div className="px-5 pb-6 md:w-88 md:max-w-[80vw] md:px-6">
                      <p className="leading-relaxed">{pillar.summary}</p>
                      <a href={`#${pillar.id}`} className="mt-5 inline-flex items-center gap-2 border-b border-white pb-1 font-heading font-medium">
                        Read this chapter <FiArrowDown aria-hidden />
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 h-4 bg-report-purple" />
          <div className="h-5 bg-report-ink" />
        </div>
      </div>
    </section>
  );
}
