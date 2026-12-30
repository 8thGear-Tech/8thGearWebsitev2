import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findReport, reports } from "@/data/reports";
import { ReportPage } from "./_components/ReportPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return reports.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/reports/[slug]">): Promise<Metadata> {
  const report = findReport((await params).slug);
  if (!report) return {};

  const title = `${report.year} ${report.title} | 8thGear Hub`;
  return {
    // Social networks need absolute image URLs.
    metadataBase: new URL("https://www.8thgearpartners.com"),
    title,
    description: report.description,
    openGraph: { title, description: report.description, type: "article", images: [report.ogImage] },
    twitter: { card: "summary_large_image", title, description: report.description, images: [report.ogImage] },
  };
}

export default async function Page({ params }: PageProps<"/reports/[slug]">) {
  const report = findReport((await params).slug);
  if (!report) notFound();

  return <ReportPage report={report} />;
}
