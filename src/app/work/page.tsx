import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { WorkGrid } from "@/components/home/work-grid";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore software products across web, mobile, AI, cloud, and design, credited to their original teams.",
};

export default function WorkPage() {
  return <main id="content">
    <PageHero eyebrow="Work" title={<>Software that people <span className="gradient-text">actually use.</span></>}>
      <p>A library of products across the disciplines we work in: mobile, AI, full-stack, cloud, backend, and product design.</p>
    </PageHero>
    <section className="section" style={{ paddingTop: 0 }}><div className="container"><WorkGrid full /></div></section>
    <Cta />
  </main>;
}
