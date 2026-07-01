import type { Metadata } from "next";
import { ProjectPageTemplate } from "@/app/projects/[slug]/page-template";

export const metadata: Metadata = {
  title: "NGO Distribution Performance Dashboard",
  description: "Case study for a synthetic NGO distribution performance dashboard by Eyob Yohannes."
};

export default function NgoProjectPage() {
  return <ProjectPageTemplate slug="ngo-distribution-performance-dashboard" />;
}
