import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { ServicesBento } from "@/components/home/services-bento";
import { Why } from "@/components/home/why";
import { Process } from "@/components/home/process";
import { WorkSection } from "@/components/home/work-section";
import { Engagements } from "@/components/home/engagements";
import { TechStack } from "@/components/home/tech-stack";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

export default function HomePage() {
  return <main id="content">
    <Hero />
    <Marquee />
    <ServicesBento />
    <Why />
    <Process />
    <WorkSection />
    <Engagements />
    <TechStack />
    <Faq />
    <Cta />
  </main>;
}
