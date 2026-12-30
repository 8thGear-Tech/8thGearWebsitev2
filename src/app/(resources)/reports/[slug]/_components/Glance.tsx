"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ImpactReport, Stat } from "@/data/reports/types";
import { CONTAINER, CountUp, CUT_CORNER, EASE, Reveal, SECTION, SectionTitle } from "./primitives";

/** `brief` keeps to the headline outcomes and funding, for the overview page. */
export function Glance({ glance, year, brief = false }: { glance: ImpactReport["glance"]; year: string; brief?: boolean }) {
  return (
    <section id="glance" className={`${SECTION} bg-report-blush py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>{`Our ${year} impact`}</SectionTitle>

        <StatGrid stats={glance.outcomes} className="mt-12 sm:grid-cols-2 lg:grid-cols-3" size="text-5xl lg:text-6xl" />

        <motion.div
          initial="closed"
          whileInView="open"
          viewport={{ once: true, amount: 0.3 }}
          className={brief ? "mt-16" : "my-16"}
        >
          <motion.div
            variants={{ closed: { clipPath: "inset(0 100% 0 0)" }, open: { clipPath: "inset(0 0% 0 0)" } }}
            transition={{ duration: 1.1, ease: EASE }}
            className="bg-report-magenta px-7 py-10 text-white lg:px-12 lg:py-14"
          >
            <p className="font-heading font-medium">Capital enabled</p>
            <p className="mt-2 text-balance font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">
              <CountUp value={glance.capital.value} />
            </p>
            <p className="mt-3 text-lg">{glance.capital.label}</p>
          </motion.div>
        </motion.div>

        {!brief && <InclusionAndGoals glance={glance} />}
      </div>
    </section>
  );
}

function InclusionAndGoals({ glance }: { glance: ImpactReport["glance"] }) {
  return (
    <>
      <h3 className="text-2xl font-medium text-report-purple">Inclusion and reach</h3>
      <StatGrid stats={glance.inclusion} className="mt-8 sm:grid-cols-2" size="text-4xl lg:text-5xl" />

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-2xl font-medium text-report-purple">Global goals we work towards</h3>
          <ul className="mt-6 grid grid-cols-2 gap-2">
            {glance.goals.map((goal, index) => (
              <motion.li
                key={goal.number}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 220, damping: 18, delay: index * 0.07 }}
                style={{ backgroundColor: goal.color }}
                className="flex min-h-28 flex-col justify-between gap-2 p-4 text-white"
              >
                <span className="font-heading text-3xl font-bold">{goal.number}</span>
                <span className="text-sm font-semibold leading-tight">{goal.title}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        <Reveal className="flex">
          <div className={`${CUT_CORNER} flex w-full flex-col justify-center bg-report-green p-8 text-white lg:p-12`}>
            <p className="font-heading text-7xl lg:text-8xl">
              <CountUp value={glance.hiring.value} />
            </p>
            <p className="mt-2">{glance.hiring.text}</p>
            <h3 className="mt-6 border-t border-white/30 pt-5 text-xl font-medium">{glance.hiring.title}</h3>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function StatGrid({ stats, className, size }: { stats: Stat[]; className: string; size: string }) {
  return (
    <dl className={`grid gap-x-12 gap-y-10 ${className}`}>
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={(index % 3) * 0.08} className="border-t border-report-ink/20 pt-5">
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <p className={`font-heading text-report-magenta ${size}`}>
              <CountUp value={stat.value} still={stat.still} />
            </p>
            <p aria-hidden className="mt-2 font-heading font-medium">
              {stat.label}
            </p>
            {stat.note && <p className="mt-1 text-sm leading-relaxed text-report-ink/80">{stat.note}</p>}
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

export function Voices({ voices, year }: { voices: ImpactReport["voices"]; year: string }) {
  return (
    <section id="voices" className={`${SECTION} py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>Voices of impact</SectionTitle>
        <p className="mt-4 max-w-xl text-lg text-report-purple">{voices.intro}</p>

        <Reveal className="mt-12">
          <figure
            className={`${CUT_CORNER} grid items-center gap-8 bg-report-purple p-8 text-white md:grid-cols-[14rem_1fr] lg:gap-14 lg:p-14`}
          >
            <Image
              src={voices.image.src}
              alt={voices.image.alt}
              width={960}
              height={960}
              sizes="224px"
              className="h-auto w-40 rounded-full md:w-full"
            />
            <div>
              <p className="text-sm font-semibold text-report-pink">{voices.label}</p>
              <blockquote className="mt-3 text-pretty font-heading text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                “{voices.quote.text}”
              </blockquote>
              <figcaption className="mt-6 text-sm leading-relaxed">
                <strong>{voices.quote.name}</strong>, {voices.quote.role}
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <h3 className="mt-16 text-2xl font-medium text-report-purple">What our {year} cohorts told us</h3>
        <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {voices.ratings.map((rating) => (
            <li key={rating.text}>
              <RatingRing value={rating.value} />
              <p className="mt-4 text-sm leading-relaxed">{rating.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RatingRing({ value }: { value: number }) {
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="44" fill="none" strokeWidth="8" className="stroke-report-magenta/12" />
        <motion.circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          strokeWidth="8"
          className="stroke-report-magenta"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.5, ease: EASE }}
        />
      </svg>
      <p className="absolute inset-0 flex items-center justify-center font-heading text-3xl text-report-magenta">
        <CountUp value={`${value}%`} />
      </p>
    </div>
  );
}
