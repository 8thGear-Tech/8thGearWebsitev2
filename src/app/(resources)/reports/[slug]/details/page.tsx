import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findReport, reports } from "@/data/reports";
import { reportMetadata } from "../_metadata";
import { ReportPage } from "../_components/ReportPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return reports.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/reports/[slug]/details">): Promise<Metadata> {
  const report = findReport((await params).slug);
  return report ? reportMetadata(report) : {};
}

export default async function Page({ params }: PageProps<"/reports/[slug]/details">) {
  const report = findReport((await params).slug);
  if (!report) notFound();

  return <ReportPage report={report} />;
}
