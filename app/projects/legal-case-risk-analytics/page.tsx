import type { Metadata } from "next";
import { ProjectPageTemplate } from "@/app/projects/[slug]/page-template";

export const metadata: Metadata = {
  title: "Legal Case Risk Analytics",
  description: "Case study for a synthetic legal case risk analytics dashboard by Eyob Yohannes."
};

export default function LegalProjectPage() {
  return <ProjectPageTemplate slug="legal-case-risk-analytics" />;
}
