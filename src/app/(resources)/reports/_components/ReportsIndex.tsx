"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { detailedReportPath, reportOverviewPath } from "@/data/reports/paths";
import type { ImpactReport } from "@/data/reports/types";

type ReportSummary = Pick<ImpactReport, "slug" | "year" | "title" | "tagline" | "cover" | "pdf">;

export function ReportsIndex({ reports }: { reports: ReportSummary[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-report-blush px-4 py-14 lg:py-20">
        <div className="mx-auto max-w-275">
          <h1 className="text-4xl font-medium text-report-purple lg:text-5xl">Impact Reports</h1>
          <p className="mt-3 max-w-xl text-lg text-report-ink/80">
            What we set out to do each year, what happened, and the people behind the numbers.
          </p>

          <ul className="mt-12 space-y-16">
            {reports.map((report) => (
              <li key={report.slug} className="grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-14">
                <Link
                  href={reportOverviewPath(report.slug)}
                  className="block"
                  aria-label={`${report.year} ${report.title} overview`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30, rotate: 0 }}
                    animate={{ opacity: 1, y: 0, rotate: -2 }}
                    whileHover={{ rotate: 0, y: -8 }}
                    transition={{ type: "spring", stiffness: 140, damping: 16 }}
                    className="shadow-brand-lg"
                  >
                    <Image src={report.cover} alt="" width={900} height={1274} preload sizes="320px" className="h-auto w-full" />
                  </motion.div>
                </Link>
                <div>
                  <h2 className="text-3xl font-medium text-report-magenta lg:text-4xl">
                    {report.year} {report.title}
                  </h2>
                  <p className="mt-3 max-w-lg text-lg">{report.tagline}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={reportOverviewPath(report.slug)}
                      className="inline-flex items-center gap-2 bg-report-magenta px-6 py-3 font-heading font-medium text-white transition-colors hover:bg-report-purple"
                    >
                      See the overview <FiArrowRight aria-hidden />
                    </Link>
                    <Link
                      href={detailedReportPath(report.slug)}
                      className="inline-flex items-center border border-report-purple px-6 py-3 font-heading font-medium text-report-purple transition-colors hover:bg-report-purple hover:text-white"
                    >
                      Read the detailed report
                    </Link>
                    {report.pdf && (
                      <a
                        href={report.pdf.href}
                        download
                        className="inline-flex items-center gap-2 border border-report-purple px-6 py-3 font-heading font-medium text-report-purple transition-colors hover:bg-report-purple hover:text-white"
                      >
                        <FiDownload aria-hidden /> Download PDF ({report.pdf.size})
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MotionConfig>
  );
}
