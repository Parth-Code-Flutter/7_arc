import { SelectedWork } from "@/components/home/selected-work";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore six independent software projects with product images and links to the original teams.",
};

export default function WorkPage() {
  return (
    <main id="content">
      <SelectedWork full />
    </main>
  );
}
