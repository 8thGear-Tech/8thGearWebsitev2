import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findReport, reports } from "@/data/reports";
import { reportMetadata } from "../_metadata";
import { OverviewPage } from "../_components/OverviewPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return reports.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/reports/[slug]/overview">): Promise<Metadata> {
  const report = findReport((await params).slug);
  return report ? reportMetadata(report, `${report.title} Overview`) : {};
}

export default async function Page({ params }: PageProps<"/reports/[slug]/overview">) {
  const report = findReport((await params).slug);
  if (!report) notFound();

  return <OverviewPage report={report} />;
}
