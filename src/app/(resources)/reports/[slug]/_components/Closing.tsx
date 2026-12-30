"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tab, TabGroup, TabList } from "@headlessui/react";
import type { ImpactReport } from "@/data/reports/types";
import { CONTAINER, DownloadButton, EASE, ParallaxImage, Reveal, SECTION, SectionTitle, Words } from "./primitives";

export function Thanks({ thanks }: { thanks: ImpactReport["thanks"] }) {
  return (
    <section id="thanks" className={`${SECTION} bg-report-purple py-20 text-white lg:py-28`}>
      <div className={CONTAINER}>
        <h2 className="text-6xl font-medium lg:text-8xl">
          <Words text="Thank you." />
        </h2>
        <Reveal>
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
            <Image
              src={thanks.image.src}
              alt={thanks.image.alt}
              width={1800}
              height={852}
              sizes="(min-width: 992px) 560px, 100vw"
              className="h-auto w-full"
            />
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
