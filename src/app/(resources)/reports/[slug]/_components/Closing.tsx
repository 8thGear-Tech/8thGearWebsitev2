"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogPanel, Tab, TabGroup, TabList } from "@headlessui/react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import type { ImpactReport, ReportImage } from "@/data/reports/types";
import { CONTAINER, CountUp, CUT_CORNER, DownloadButton, EASE, ParallaxImage, Reveal, SECTION, SectionTitle } from "./primitives";

export function More({ more, year }: { more: ImpactReport["more"]; year: string }) {
  return (
    <section id="more" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>More from {year}</SectionTitle>
        <p className="mt-4 text-lg text-report-purple">{more.intro}</p>
        <div className="mt-12 space-y-6">
          {more.features.map((feature) => (
            <Reveal key={feature.title}>
              <div className="grid bg-report-purple text-white lg:grid-cols-[3fr_2fr]">
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  {feature.eyebrow && <p className="text-sm font-semibold text-report-pink">{feature.eyebrow}</p>}
                  <h3 className="mt-1 text-2xl font-medium lg:text-3xl">{feature.title}</h3>
                  <p className="mt-3 max-w-[60ch] leading-relaxed">{feature.text}</p>
                  {feature.stats && (
                    <dl className="mt-6 flex flex-wrap gap-x-9 gap-y-4">
                      {feature.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col-reverse">
                          <dt className="text-sm">{stat.label}</dt>
                          <dd className="font-heading text-4xl">
                            <CountUp value={stat.value} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mt-6 text-sm text-white/85">{feature.caption}</p>
                </div>
                <ParallaxImage image={feature.image} sizes="(min-width: 992px) 460px, 100vw" className="min-h-72" distance={4} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Gallery images={more.gallery} />
    </section>
  );
}

function Gallery({ images }: { images: ReportImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = (by: number) => setOpen((current) => (current === null ? null : (current + by + images.length) % images.length));

  return (
    <>
      <ul className="scrollbar-none mt-6 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 lg:scroll-px-8 lg:px-8">
        {images.map((image, index) => (
          <li key={image.src} className="shrink-0 snap-start">
            <button type="button" onClick={() => setOpen(index)} aria-label={`Enlarge: ${image.alt}`} className="block h-56 overflow-hidden lg:h-72">
              <motion.span whileHover={{ scale: 1.05 }} transition={{ duration: 0.5, ease: EASE }} className="block h-full">
                {/* The real size comes from the file: height is fixed by the row, width follows. */}
                <Image src={image.src} alt="" width={900} height={660} sizes="450px" className="h-full w-auto max-w-none" />
              </motion.span>
            </button>
          </li>
        ))}
      </ul>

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

function LightboxButton({ label, onClick, icon }: { label: string; onClick: () => void; icon: React.ReactNode }) {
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

export function LookingAhead({ next, year }: { next: ImpactReport["next"]; year: string }) {
  return (
    <section id="next" className={`${SECTION} py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>Building what comes next</SectionTitle>
        <p className="mt-4 max-w-2xl text-lg text-report-purple">{next.intro}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <Reveal className="flex">
            <div className={`${CUT_CORNER} bg-report-purple p-8 text-white lg:p-12`}>
              <p className="text-sm font-semibold text-report-pink">Our biggest lesson</p>
              <h3 className="mt-2 text-balance text-3xl font-medium lg:text-4xl">{next.lesson.title}</h3>
              <p className="mt-4 max-w-[60ch] leading-relaxed">{next.lesson.text}</p>
              <p className="mt-6 border-t border-white/25 pt-4 text-sm italic">{next.lesson.example}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex">
            <div className="flex w-full flex-col justify-center bg-report-blush p-8 lg:p-10">
              <p className="text-sm font-semibold text-report-green">From our clinic</p>
              <h3 className="mt-2 text-2xl font-medium text-report-purple">{next.clinic.title}</h3>
              <p className="mt-3 leading-relaxed">{next.clinic.text}</p>
            </div>
          </Reveal>
        </div>

        <h3 className="mt-16 text-2xl font-medium text-report-purple">Where we’re going in {Number(year) + 1}</h3>
        <ul className="mt-8 grid gap-10 lg:grid-cols-3">
          {next.plans.map((plan, index) => (
            <li key={plan.title}>
              <motion.div
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: index * 0.15, ease: EASE }}
                className="h-1 origin-left bg-report-magenta"
              />
              <h4 className="mt-5 text-xl font-medium">{plan.title}</h4>
              <p className="mt-2 leading-relaxed">{plan.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Thanks({ thanks }: { thanks: ImpactReport["thanks"] }) {
  return (
    <section className="bg-report-purple py-20 text-white lg:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <h2 className="text-6xl font-medium lg:text-8xl">Thank you.</h2>
          <p className="mt-5 max-w-xl text-lg">{thanks.intro}</p>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {thanks.groups.map((group) => (
              <li key={group.title} className="border-t border-report-pink/60 pt-4">
                <h3 className="font-medium">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{group.text}</p>
                {group.names && <p className="mt-2 text-sm font-semibold leading-relaxed">{group.names}</p>}
              </li>
            ))}
          </ul>
          <Reveal>
            <Image src={thanks.image.src} alt={thanks.image.alt} width={1800} height={852} sizes="(min-width: 992px) 560px, 100vw" className="h-auto w-full" />
            <p className="mt-6">
              With gratitude,
              <strong className="block">{thanks.signOff}</strong>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Partners({ partners }: { partners: ImpactReport["partners"] }) {
  const groups = [{ group: "All", logos: partners.flatMap(({ logos }) => logos) }, ...partners];
  const [selected, setSelected] = useState(0);

  return (
    <section id="partners" className={`${SECTION} py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>Our partners</SectionTitle>
        <p className="mt-4 text-lg text-report-purple">Thank you to the partners who build alongside us.</p>

        <TabGroup selectedIndex={selected} onChange={setSelected}>
          <TabList aria-label="Partner type" className="mt-8 flex flex-wrap gap-2">
            {groups.map(({ group }) => (
              <Tab
                key={group}
                className="border border-report-purple/40 px-4 py-2 font-heading text-sm text-report-purple transition-colors hover:border-report-purple data-[selected]:bg-report-purple data-[selected]:text-white"
              >
                {group}
              </Tab>
            ))}
          </TabList>
        </TabGroup>

        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {groups[selected].logos.map((logo) => (
              <motion.li
                key={logo.src}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative h-16"
              >
                <Image src={logo.src} alt={logo.name} fill sizes="200px" className="object-contain" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}

export function Closing({ closing, pdf }: { closing: ImpactReport["closing"]; pdf: ImpactReport["pdf"] }) {
  return (
    <section>
      <ParallaxImage
        image={closing.image}
        sizes="100vw"
        className="relative z-10 h-[60vw] max-h-160 [clip-path:polygon(0_0,100%_0,100%_84%,0_100%)]"
      />
      <div className="-mt-[10vw] bg-report-magenta pb-20 pt-[14vw] text-white lg:-mt-28 lg:pt-44">
        <div className={CONTAINER}>
          <h2 className="text-balance text-4xl font-medium lg:text-6xl">{closing.title}</h2>
          <p className="mt-4 text-lg">{closing.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${closing.email}`}
              className="inline-flex items-center bg-white px-6 py-3 font-heading font-medium text-report-magenta transition-colors hover:bg-report-blush"
            >
              {closing.email}
            </a>
            <DownloadButton pdf={pdf} className="border border-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
