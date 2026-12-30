"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { detailedReportPath } from "@/data/reports/paths";
import type { ImpactReport, Pillar } from "@/data/reports/types";
import { ChapterNav } from "./ChapterNav";
import { Thanks } from "./Closing";
import { Glance } from "./Glance";
import { Pillars } from "./Pillars";
import { ReportHero } from "./ReportHero";
import { CONTAINER, DownloadButton, Reveal, SlideIn, StatRow, toneText, Wipe, Words } from "./primitives";

const chapters = [
  { id: "glance", label: "At a glance" },
  { id: "pillars", label: "How we work" },
  { id: "thanks", label: "Thank you" },
];

/** The short version: headline figures and one highlight per pillar, leading to the detailed report. */
export function OverviewPage({ report }: { report: ImpactReport }) {
  const detailed = detailedReportPath(report.slug);

  return (
    <MotionConfig reducedMotion="user">
      <article className="overflow-x-clip bg-white text-report-ink">
        <ReportHero
          report={report}
          label="Overview"
          actions={
            <>
              <DetailedReportLink href={detailed} className="bg-white text-report-purple" />
              <DownloadButton pdf={report.pdf} className="border border-white/60 transition-colors hover:bg-white/10" />
            </>
          }
        />
        <ChapterNav chapters={chapters} pdf={report.pdf} />
        <Glance glance={report.glance} year={report.year} brief />
        <Pillars pillars={report.pillars} vision={report.vision} chapterBase={detailed} />
        <div className="py-16 lg:py-24">
          <div className={`${CONTAINER} space-y-20 lg:space-y-28`}>
            {report.pillars.map((pillar, index) => (
              <PillarHighlight key={pillar.id} pillar={pillar} href={`${detailed}#${pillar.id}`} flipped={index % 2 === 1} />
            ))}
          </div>
        </div>
        <Thanks thanks={report.thanks} />
        <section className="bg-report-magenta py-16 text-white lg:py-20">
          <div className={CONTAINER}>
            <h2 className="text-balance text-4xl font-medium lg:text-5xl">
              <Words text="Read the full story" />
            </h2>
            <Reveal>
              <p className="mt-4 max-w-xl text-lg">
                The detailed report covers every programme, the founders behind the results, and what we plan for{" "}
                {Number(report.year) + 1}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <DetailedReportLink href={detailed} className="bg-white text-report-magenta" />
                <DownloadButton pdf={report.pdf} className="border border-white" />
              </div>
            </Reveal>
          </div>
        </section>
      </article>
    </MotionConfig>
  );
}

function DetailedReportLink({ href, className }: { href: string; className: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 px-6 py-3 font-heading font-medium ${className}`}>
      Read the detailed report
      <FiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function PillarHighlight({ pillar, href, flipped }: { pillar: Pillar; href: string; flipped: boolean }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <Wipe from={flipped ? "right" : "left"} className={flipped ? "lg:order-2" : ""}>
        <Image
          src={pillar.image}
          alt=""
          width={1800}
          height={1302}
          sizes="(min-width: 992px) 560px, 100vw"
          className="aspect-[16/10] w-full object-cover"
        />
      </Wipe>
      <div>
        <h3 className={`text-balance text-3xl font-medium leading-tight lg:text-4xl lg:leading-tight ${toneText[pillar.tone]}`}>
          <Words text={pillar.title} />
        </h3>
        <SlideIn from={flipped ? "left" : "right"}>
          <p className="mt-4 max-w-[60ch] leading-relaxed">{pillar.summary}</p>
        </SlideIn>
        <div className="mt-8">
          <StatRow stats={pillar.highlights} tone={pillar.tone} compact />
        </div>
        <Link
          href={href}
          className={`group mt-8 inline-flex items-center gap-2 border-b pb-1 font-heading font-medium ${toneText[pillar.tone]}`}
        >
          Read this chapter
          <FiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1.5" />
        </Link>
      </div>
    </div>
  );
}
