"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { reportOverviewPath } from "@/data/reports/paths";
import type { ImpactReport } from "@/data/reports/types";
import { ChapterNav } from "./ChapterNav";
import { ReportHero } from "./ReportHero";
import { About, Welcome } from "./Introduction";
import { Glance, Voices } from "./Glance";
import { Pillars } from "./Pillars";
import { Chapter } from "./Chapter";
import { Closing, Partners, Thanks } from "./Closing";
import { More } from "./More";
import { LookingAhead } from "./LookingAhead";
import { DownloadButton } from "./primitives";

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
        <ReportHero
          report={report}
          actions={
            <>
              <DownloadButton pdf={report.pdf} className="bg-white text-report-purple" />
              <Link
                href={reportOverviewPath(report.slug)}
                className="border border-white/60 px-6 py-3 font-heading font-medium transition-colors hover:bg-white/10"
              >
                Short on time? See the overview
              </Link>
            </>
          }
        />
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
