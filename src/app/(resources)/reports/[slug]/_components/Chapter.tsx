"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Pillar, Story, Tone, Winner } from "@/data/reports/types";
import { CONTAINER, CUT_CORNER, EASE, ParallaxImage, Reveal, SECTION, StatRow, toneBg, toneText } from "./primitives";

export function Chapter({ pillar, number }: { pillar: Pillar; number: number }) {
  return (
    <section id={pillar.id} className={SECTION}>
      <ChapterOpener pillar={pillar} number={number} />
      {pillar.stories.map((story, index) => (
        <StoryBlock key={story.id} story={story} tone={pillar.tone} flipped={index % 2 === 1} />
      ))}
    </section>
  );
}

function ChapterOpener({ pillar, number }: { pillar: Pillar; number: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const drift = reduceMotion ? 0 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [`${-8 * drift}%`, `${8 * drift}%`]);
  const numberX = useTransform(scrollYProgress, [0, 1], [160 * drift, -160 * drift]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <div className="relative h-[70vw] max-h-[34rem] overflow-hidden lg:h-[34rem]">
        <motion.div style={{ y: imageY }} className="absolute -inset-y-[9%] inset-x-0">
          <Image src={pillar.image} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
        </motion.div>
      </div>
      <div
        className={`relative -mt-20 pb-14 pt-28 text-white [clip-path:polygon(0_5rem,100%_0,100%_100%,0_100%)] lg:-mt-44 lg:pb-20 lg:pt-52 lg:[clip-path:polygon(0_9rem,100%_0,100%_100%,0_100%)] ${toneBg[pillar.tone]}`}
      >
        <motion.span
          aria-hidden
          style={{ x: numberX }}
          className="absolute -bottom-[0.12em] right-[6%] font-heading text-[16rem] font-medium leading-none text-white/15 lg:text-[30rem]"
        >
          {number}
        </motion.span>
        <div className={`${CONTAINER} relative`}>
          <Reveal>
            <p className="font-heading font-medium">Pillar {number}</p>
            <h2 className="mt-2 max-w-3xl text-balance text-4xl font-medium leading-tight lg:text-6xl lg:leading-tight">{pillar.title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{pillar.intro}</p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function StoryBlock({ story, tone, flipped }: { story: Story; tone: Tone; flipped: boolean }) {
  return (
    <div id={story.id} className={`${SECTION} py-16 lg:py-24 ${flipped ? "bg-report-blush" : "bg-white"}`}>
      <div className={CONTAINER}>
        <Reveal className="max-w-3xl">
          <p className={`text-sm font-semibold ${toneText[tone]}`}>{story.eyebrow}</p>
          <h3 className="mt-2 text-balance text-3xl font-medium leading-tight text-report-ink lg:text-5xl lg:leading-tight">{story.title}</h3>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={`space-y-4 leading-relaxed ${flipped ? "lg:order-2" : ""}`}>
            {story.body.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <div className="space-y-6">
            <ParallaxImage image={story.image} sizes="(min-width: 992px) 560px, 100vw" className="aspect-[16/10] w-full" distance={4} />
            {story.insights?.map((insight) => (
              <Reveal key={insight.label}>
                <p className={`border-t pt-3 text-sm leading-relaxed ${toneText[tone]}`}>
                  <strong>{insight.label}:</strong> <span className="text-report-ink">{insight.text}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {story.stats.length > 0 && (
          <div className="mt-12 border-y border-report-ink/15 py-8">
            <StatRow stats={story.stats} tone={tone} />
          </div>
        )}

        {story.bars && <Bars bars={story.bars} tone={tone} />}

        {story.cards && (
          <ul className="mt-12 grid gap-x-10 gap-y-8 lg:grid-flow-col lg:auto-cols-fr">
            {story.cards.map((card, index) => (
              <li key={card.title}>
                <Reveal delay={index * 0.08}>
                  {card.eyebrow && <p className={`text-sm font-semibold ${toneText[tone]}`}>{card.eyebrow}</p>}
                  <h4 className="text-xl font-medium">{card.title}</h4>
                  <p className="mt-2 max-w-[68ch] leading-relaxed">{card.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {(story.quote || story.winners) && (
          <div className={`mt-12 grid gap-6 ${story.quote && story.winners ? "lg:grid-cols-2" : ""}`}>
            {story.quote && (
              <Reveal className="flex">
                <figure className={`${CUT_CORNER} flex w-full flex-col justify-between gap-8 bg-report-purple p-8 text-white lg:p-10`}>
                  <blockquote className="max-w-[60ch] text-pretty pr-4 font-heading text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                    “{story.quote.text}”
                  </blockquote>
                  <figcaption className="text-sm">
                    <strong className="block text-base">{story.quote.name}</strong>
                    {story.quote.role}
                  </figcaption>
                </figure>
              </Reveal>
            )}
            {story.winners && <Winners title={story.winners.title} items={story.winners.items} />}
          </div>
        )}
      </div>
    </div>
  );
}

function Winners({ title, items }: { title: string; items: Winner[] }) {
  const isPodium = items.every((item) => item.amount);
  return (
    <div className="flex flex-col bg-report-green p-8 text-white lg:p-10">
      <h4 className="text-xl font-medium">{title}</h4>
      {isPodium ? <Podium items={items} /> : <WinnerList items={items} />}
    </div>
  );
}

function Podium({ items }: { items: Winner[] }) {
  const top = Math.max(...items.map((item) => item.amount ?? 0));
  return (
    <ol className="mt-6 grid flex-1 grid-cols-3 items-end gap-2 sm:gap-3">
      {items.map((item, index) => (
        // The column triggers the step: a step hidden by its own box never counts as in view.
        <motion.li
          key={item.name}
          initial="down"
          whileInView="up"
          viewport={{ once: true, amount: 0.5 }}
          className="flex flex-col"
        >
          <span className="text-balance font-heading text-sm font-medium leading-snug sm:text-base">{item.name}</span>
          <span className="mt-1 text-xs tabular-nums sm:text-sm">{item.award}</span>
          {/* The step slides up inside a box of its final height, so the page never shifts. */}
          <span aria-hidden className="mt-3 block overflow-hidden" style={{ height: `${((item.amount ?? 0) / top) * 11}rem` }}>
            <motion.span
              variants={{ down: { y: "101%" }, up: { y: 0 } }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 * (items.length - 1 - index) }}
              className="flex h-full items-start justify-center bg-[#f3b63f] pt-2 font-heading text-3xl font-bold text-report-ink"
            >
              {index + 1}
            </motion.span>
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

function WinnerList({ items }: { items: Winner[] }) {
  return (
    <ul className="mt-4 divide-y divide-white/25">
      {items.map((item, index) => (
        <motion.li
          key={item.name}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
          className="py-4 last:pb-0"
        >
          <p className="font-heading text-xl font-medium">{item.name}</p>
          <p className="mt-0.5 text-sm font-semibold text-[#f9cf7a]">{item.award}</p>
          {item.detail && <p className="mt-0.5 text-sm">{item.detail}</p>}
        </motion.li>
      ))}
    </ul>
  );
}

function Bars({ bars, tone }: { bars: NonNullable<Story["bars"]>; tone: Tone }) {
  const max = Math.max(...bars.items.map((item) => item.value));
  return (
    <div className="mt-12">
      <h4 className="text-xl font-medium">{bars.title}</h4>
      <ul className="mt-5 space-y-3">
        {bars.items.map((item, index) => (
          <li key={item.label} className="grid items-center gap-x-5 sm:grid-cols-[11rem_1fr]">
            <span>{item.label}</span>
            <span className="flex items-center gap-3">
              <motion.span
                aria-hidden
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.value / max) * 88}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, delay: index * 0.1, ease: EASE }}
                className={`h-9 ${toneBg[index === 0 ? "magenta" : tone]}`}
              />
              <span className="font-heading text-lg tabular-nums">{item.value}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm">{bars.note}</p>
    </div>
  );
}
