"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Dialog, DialogPanel } from "@headlessui/react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import type { ImpactReport, ReportImage } from "@/data/reports/types";
import { CONTAINER, CountUp, EASE, ParallaxImage, Reveal, SECTION, SectionTitle, SlideIn, Wipe, Words } from "./primitives";

export function More({ more, year }: { more: ImpactReport["more"]; year: string }) {
  return (
    <section id="more" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>{`More from ${year}`}</SectionTitle>
        <Reveal>
          <p className="mt-4 text-lg text-report-purple">{more.intro}</p>
        </Reveal>
        <div className="mt-12 space-y-6">
          {more.features.map((feature, index) => (
            <Feature key={feature.title} feature={feature} flipped={index % 2 === 1} />
          ))}
        </div>
      </div>
      <Gallery images={more.gallery} />
    </section>
  );
}

/** The panel uncovers from one side while its photo uncovers from the other. */
function Feature({ feature, flipped }: { feature: ImpactReport["more"]["features"][number]; flipped: boolean }) {
  const side = flipped ? "right" : "left";
  return (
    <div className={`grid text-white ${flipped ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"}`}>
      <div className={`relative ${flipped ? "lg:order-2" : ""}`}>
        {/* Only the colour is wiped. Text inside a clipped box would never register as in view. */}
        <Wipe from={side} className="absolute inset-0">
          <div className="h-full bg-report-purple" />
        </Wipe>
        <div className="relative flex h-full flex-col justify-center p-8 lg:p-12">
          <SlideIn from={side} delay={0.2}>
            {feature.eyebrow && <p className="text-sm font-semibold text-report-pink">{feature.eyebrow}</p>}
            <h3 className="mt-1 text-2xl font-medium lg:text-3xl">
              <Words text={feature.title} delay={0.3} />
            </h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed">{feature.text}</p>
          </SlideIn>
          {feature.stats && (
            <dl className="mt-6 flex flex-wrap gap-x-9 gap-y-4">
              {feature.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 240, damping: 15, delay: 0.4 + index * 0.1 }}
                  className="flex origin-bottom-left flex-col-reverse"
                >
                  <dt className="text-sm">{stat.label}</dt>
                  <dd className="font-heading text-4xl">
                    <CountUp value={stat.value} />
                  </dd>
                </motion.div>
              ))}
            </dl>
          )}
          <p className="mt-6 text-sm text-white/85">{feature.caption}</p>
        </div>
      </div>
      <Wipe from={flipped ? "left" : "right"} className="min-h-72">
        <ParallaxImage image={feature.image} sizes="(min-width: 992px) 460px, 100vw" className="h-full min-h-72" distance={6} />
      </Wipe>
    </div>
  );
}

function Gallery({ images }: { images: ReportImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // The row glides in from the right as the page scrolls, and settles at its natural position.
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "center center"] });
  const x = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 320, 0]);
  const step = (by: number) => setOpen((current) => (current === null ? null : (current + by + images.length) % images.length));

  return (
    <>
      <div ref={rowRef} className="scrollbar-none mt-10 snap-x scroll-px-5 overflow-x-auto overflow-y-hidden py-4 lg:scroll-px-8">
        <motion.ul style={{ x }} className="flex w-max gap-3 px-5 lg:px-8">
          {images.map((image, index) => (
            <motion.li
              key={image.src}
              initial={{ rotate: index % 2 ? 5 : -5, scale: 0.88 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 90, damping: 13, delay: Math.min(index, 4) * 0.08 }}
              className="shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`Enlarge: ${image.alt}`}
                className="block h-56 overflow-hidden lg:h-72"
              >
                <motion.span whileHover={{ scale: 1.05 }} transition={{ duration: 0.5, ease: EASE }} className="block h-full">
                  {/* The real size comes from the file: height is fixed by the row, width follows. */}
                  <Image src={image.src} alt="" width={900} height={660} sizes="450px" className="h-full w-auto max-w-none" />
                </motion.span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <Dialog open={open !== null} onClose={() => setOpen(null)} className="relative z-[1300]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-report-ink/95" aria-hidden />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel
            className="relative flex h-full w-full max-w-250 flex-col justify-center text-white"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            {open !== null && (
              <>
                <motion.div
                  key={open}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative h-[70vh]"
                >
                  <Image src={images[open].src} alt={images[open].alt} fill sizes="1000px" className="object-contain" />
                </motion.div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <p className="text-sm" aria-live="polite">
                    {images[open].alt}
                  </p>
                  <div className="flex shrink-0 gap-2">
                    <LightboxButton label="Previous photo" onClick={() => step(-1)} icon={<FiArrowLeft />} />
                    <LightboxButton label="Next photo" onClick={() => step(1)} icon={<FiArrowRight />} />
                    <LightboxButton label="Close" onClick={() => setOpen(null)} icon={<FiX />} />
                  </div>
                </div>
              </>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}

function LightboxButton({ label, onClick, icon }: { label: string; onClick: () => void; icon: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center border border-white/50 text-xl transition-colors hover:bg-white hover:text-report-ink"
    >
      {icon}
    </button>
  );
}
