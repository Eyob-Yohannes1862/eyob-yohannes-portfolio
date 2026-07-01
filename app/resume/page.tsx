import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CredentialCard } from "@/components/credential-card";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume page for Eyob Yohannes, data analyst specialising in Power BI, SQL, Excel and Tableau."
};

export default function ResumePage() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="surface rounded-lg p-8">
          <h1 className="text-4xl font-semibold text-ink dark:text-white">Resume</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted dark:text-slate-300">
            Data analyst specialising in Power BI, SQL, Excel, Tableau, financial analytics, operational reporting and legal data analysis.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted dark:text-slate-300">
            <a className="text-teal" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <span>{siteConfig.location}</span>
            <span>{siteConfig.shortAvailability}</span>
          </div>
          <div className="mt-7">
            <ButtonLink href={siteConfig.resume.url} download ariaLabel={siteConfig.resume.label}>Download Resume</ButtonLink>
          </div>
        </div>
        <div className="mt-12 grid gap-12">
          <section>
            <SectionHeading title="Core capabilities" />
            <SkillsGrid />
          </section>
          <section>
            <SectionHeading title="Experience" />
            <ExperienceTimeline />
          </section>
          <section>
            <SectionHeading title="Education" />
            <div className="surface rounded-lg p-6 text-sm leading-8 text-muted dark:text-slate-300">
              Bachelor of Laws degree; postgraduate coursework in Peace and Security; Computer Science coursework.
            </div>
          </section>
          <section>
            <SectionHeading title="Certifications" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {certifications.map((credential) => <CredentialCard key={credential.name} {...credential} />)}
            </div>
          </section>
          <section>
            <SectionHeading title="Selected projects" />
            <div className="grid gap-7">
              {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
