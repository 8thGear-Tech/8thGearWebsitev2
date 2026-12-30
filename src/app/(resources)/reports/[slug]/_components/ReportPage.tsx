"use client";

import { MotionConfig } from "framer-motion";
import type { ImpactReport } from "@/data/reports/types";
import { ChapterNav } from "./ChapterNav";
import { ReportHero } from "./ReportHero";
import { About, Welcome } from "./Introduction";
import { Glance, Voices } from "./Glance";
import { Pillars } from "./Pillars";
import { Chapter } from "./Chapter";
import { Closing, LookingAhead, More, Partners, Thanks } from "./Closing";

export function ReportPage({ report }: { report: ImpactReport }) {
  const chapters = [
    { id: "welcome", label: "Welcome" },
    { id: "glance", label: "At a glance" },
    { id: "voices", label: "Voices" },
    { id: "pillars", label: "How we work" },
    ...report.pillars.map(({ id, navLabel }) => ({ id, label: navLabel })),
    { id: "more", label: "More" },
    { id: "next", label: "What’s next" },
    { id: "partners", label: "Partners" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      {/* `clip`, not `hidden`: a hidden overflow would stop the chapter bar from sticking. */}
      <article className="overflow-x-clip bg-white text-report-ink">
        <ReportHero report={report} />
        <ChapterNav chapters={chapters} pdf={report.pdf} />
        <Welcome welcome={report.welcome} />
        <About about={report.about} />
        <Glance glance={report.glance} year={report.year} />
        <Voices voices={report.voices} year={report.year} />
        <Pillars pillars={report.pillars} vision={report.vision} />
        {report.pillars.map((pillar, index) => (
          <Chapter key={pillar.id} pillar={pillar} number={index + 1} />
        ))}
        <More more={report.more} year={report.year} />
        <LookingAhead next={report.next} year={report.year} />
        <Thanks thanks={report.thanks} />
        <Partners partners={report.partners} />
        <Closing closing={report.closing} pdf={report.pdf} />
      </article>
    </MotionConfig>
  );
}
