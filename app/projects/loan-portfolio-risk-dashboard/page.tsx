import type { Metadata } from "next";
import { ProjectPageTemplate } from "@/app/projects/[slug]/page-template";

export const metadata: Metadata = {
  title: "Loan Portfolio Risk Dashboard",
  description: "Case study for a synthetic loan portfolio risk dashboard by Eyob Yohannes."
};

export default function LoanProjectPage() {
  return <ProjectPageTemplate slug="loan-portfolio-risk-dashboard" />;
}
