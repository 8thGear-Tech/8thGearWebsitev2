"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { ImpactReport } from "@/data/reports/types";
import { CONTAINER, CUT_CORNER, Reveal, SECTION, SectionTitle, SlideIn, Words } from "./primitives";

type Plan = ImpactReport["next"]["plans"][number];

export function LookingAhead({ next, year }: { next: ImpactReport["next"]; year: string }) {
  return (
    <section id="next" className={`${SECTION} py-20 lg:py-28`}>
      <div className={CONTAINER}>
        <SectionTitle>Building what comes next</SectionTitle>
        <Reveal>
          <p className="mt-4 max-w-2xl text-lg text-report-purple">{next.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <SlideIn from="left" className="flex">
            <div className={`${CUT_CORNER} w-full bg-report-purple p-8 text-white lg:p-12`}>
              <p className="text-sm font-semibold text-report-pink">Our biggest lesson</p>
              <h3 className="mt-2 text-balance text-3xl font-medium lg:text-4xl">
                <Words text={next.lesson.title} delay={0.3} />
              </h3>
              <p className="mt-4 max-w-[60ch] leading-relaxed">{next.lesson.text}</p>
              <p className="mt-6 border-t border-white/25 pt-4 text-sm italic">{next.lesson.example}</p>
            </div>
          </SlideIn>
          <SlideIn from="right" delay={0.1} className="flex">
            <div className="flex w-full flex-col justify-center bg-report-blush p-8 lg:p-10">
              <p className="text-sm font-semibold text-report-green">From our clinic</p>
              <h3 className="mt-2 text-2xl font-medium text-report-purple">
                <Words text={next.clinic.title} delay={0.4} />
              </h3>
              <p className="mt-3 leading-relaxed">{next.clinic.text}</p>
            </div>
          </SlideIn>
        </div>

        <h3 className="mt-16 text-2xl font-medium text-report-purple">
          <Words text={`Where we’re going in ${Number(year) + 1}`} />
        </h3>
        <Road plans={next.plans} />
      </div>
    </section>
  );
}

/** A road to next year: it is drawn by scrolling, and each stop lights up as the line reaches it. */
function Road({ plans }: { plans: Plan[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div ref={ref} className="relative mt-10">
      {/* Down the side on small screens, across the top on large ones. */}
      <div aria-hidden className="absolute bottom-0 left-[0.6875rem] top-0 w-0.5 bg-report-ink/15 lg:hidden">
        <motion.div style={{ scaleY: progress }} className="h-full origin-top bg-report-magenta" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-[0.6875rem] hidden h-0.5 bg-report-ink/15 lg:block">
        <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-report-magenta" />
      </div>
      <ol className="grid gap-12 lg:grid-cols-3 lg:gap-10">
        {plans.map((plan, index) => (
          <Stop key={plan.title} plan={plan} at={index / plans.length} progress={progress} />
        ))}
      </ol>
    </div>
  );
}

function Stop({ plan, at, progress }: { plan: Plan; at: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [at, at + 0.08, at + 0.16], [0, 1.35, 1]);
  return (
    <li className="relative pl-12 lg:pl-0 lg:pt-12">
      <span aria-hidden className="absolute left-0 top-0 h-6 w-6 rounded-full border-2 border-report-magenta bg-white">
        <motion.span style={{ scale }} className="absolute inset-0.5 rounded-full bg-report-magenta" />
      </span>
      <Reveal delay={at * 0.4}>
        <h4 className="text-xl font-medium">{plan.title}</h4>
        <p className="mt-2 leading-relaxed">{plan.text}</p>
      </Reveal>
    </li>
  );
}
