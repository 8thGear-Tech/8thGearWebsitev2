"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ImpactReport } from "@/data/reports/types";
import { CONTAINER, CountUp, CUT_CORNER, EASE, ParallaxImage, Reveal, SECTION, SectionTitle } from "./primitives";

export function Welcome({ welcome }: { welcome: ImpactReport["welcome"] }) {
  return (
    <section id="welcome" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-52 lg:self-start">
          <div className="relative mr-5 max-w-72 lg:max-w-none">
            <motion.div
              initial={{ x: 0, y: 0 }}
              whileInView={{ x: 18, y: 18 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="absolute inset-0 bg-report-magenta"
            />
            <Image
              src={welcome.image.src}
              alt={welcome.image.alt}
              width={830}
              height={1040}
              sizes="(min-width: 992px) 300px, 270px"
              className="relative h-auto w-full"
            />
          </div>
          <p className="mt-10 font-heading text-lg font-medium text-report-magenta">{welcome.name}</p>
          <p className="text-sm">{welcome.role}</p>
        </div>
        <div>
          <SectionTitle>Welcome</SectionTitle>
          <Reveal>
            <p className="mt-6 text-pretty font-heading text-xl leading-relaxed text-report-purple lg:text-2xl lg:leading-relaxed">
              {welcome.lead}
            </p>
          </Reveal>
          <div className="mt-8 max-w-[68ch] space-y-5 leading-relaxed">
            {welcome.body.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function About({ about }: { about: ImpactReport["about"] }) {
  return (
    <section>
      <ParallaxImage
        image={about.image}
        sizes="100vw"
        className="h-[38vw] min-h-60 max-h-140 [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]"
      />
      <div className={`${CONTAINER} pb-20 pt-10 lg:pb-24`}>
        <SectionTitle>Who we are</SectionTitle>
        <div className="mt-6 grid gap-6 leading-relaxed lg:grid-cols-2 lg:gap-14">
          {about.body.map((paragraph) => (
            <Reveal key={paragraph}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <div className={`${CUT_CORNER} h-full bg-report-purple p-8 text-white lg:p-12`}>
              <h3 className="font-medium text-report-pink">Our mission</h3>
              <p className="mt-3 text-pretty font-heading text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
                {about.mission}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={`${CUT_CORNER} h-full bg-report-green p-8 text-white`}>
              <h3 className="pr-6 text-xl font-medium">{about.clinic.title}</h3>
              <p className="mt-2 text-sm font-semibold">{about.clinic.time}</p>
              {about.clinic.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="border-t-8 border-report-magenta bg-report-ink py-12 text-white">
        <div className={CONTAINER}>
          <dl className="grid gap-8 sm:grid-cols-3">
            {about.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt>{stat.label}</dt>
                <dd className="font-heading text-6xl text-report-pink">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/85">
            {about.accreditations.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
