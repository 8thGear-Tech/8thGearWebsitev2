import type { Metadata } from "next";
import { reports } from "@/data/reports";
import { ReportsIndex } from "./_components/ReportsIndex";

export const metadata: Metadata = {
  title: "Impact Reports | 8thGear Hub",
  description: "Read 8thGear Hub & Venture Studio’s impact reports online, or download them as PDFs.",
};

export default function Page() {
  return (
    <ReportsIndex
      reports={reports.map(({ slug, year, title, tagline, cover, pdf }) => ({ slug, year, title, tagline, cover, pdf }))}
    />
  );
}
