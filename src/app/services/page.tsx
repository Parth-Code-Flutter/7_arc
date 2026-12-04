import { ServicePanels } from "@/components/home/service-panels";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, mobile apps, custom software, design, AI tools, and the systems that run a business.",
};

export default function ServicesPage() {
  return (
    <main id="content">
      <ServicePanels full />
    </main>
  );
}
