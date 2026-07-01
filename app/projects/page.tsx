import type { Metadata } from "next";
import { ProjectFilter } from "@/components/project-filter";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Analytics case studies by Eyob Yohannes covering financial, operational and legal data analysis."
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title="Projects" description="Three complete synthetic analytics projects with dashboards, SQL, DAX, documentation, findings, recommendations and limitations." />
        <ProjectFilter projects={projects} />
      </div>
    </section>
  );
}
