import { CredibilityStrip } from "@/components/credibility-strip";
import { CredentialCard } from "@/components/credential-card";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { SkillsGrid } from "@/components/skills-grid";
import { ButtonLink } from "@/components/button-link";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Featured projects" description="Completed portfolio projects are placed before the long biography because the work should carry the credibility." />
          <div className="grid gap-7">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <section className="section border-y border-line bg-white/65 dark:border-white/10 dark:bg-white/5">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading title="A legal evidence-review background applied to business intelligence" description="Legal advisory work trained Eyob to examine evidence carefully, identify inconsistencies, document assumptions and communicate conclusions that can withstand scrutiny." />
          <div className="surface rounded-lg p-6 text-base leading-8 text-muted dark:text-slate-300">
            <p>
              That discipline now shapes how he approaches operational reporting, financial analysis, legal data, risk, performance measurement and decision support. The result is analysis that separates evidence from assumption and recommendations from unsupported claims.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Services" description="Focused analytics support for organisations that need clear reporting, clean data and defensible metrics." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 5).map((service) => <ServiceCard key={service.title} {...service} />)}
          </div>
        </div>
      </section>
      <section className="section border-y border-line bg-white/65 dark:border-white/10 dark:bg-white/5">
        <div className="container-page">
          <SectionHeading title="Technical capabilities" description="No skill-percentage bars. The project pages show how these tools are used in context." />
          <SkillsGrid />
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Experience" />
          <ExperienceTimeline />
        </div>
      </section>
      <section className="section border-y border-line bg-white/65 dark:border-white/10 dark:bg-white/5">
        <div className="container-page">
          <SectionHeading title="Certifications" description="Compact credentials that support the project evidence without replacing it." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {certifications.map((credential) => <CredentialCard key={credential.name} {...credential} />)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <div className="surface rounded-lg p-8 md:p-10">
            <h2 className="max-w-3xl text-3xl font-semibold text-ink dark:text-white">Have an analyst role or reporting problem to solve?</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted dark:text-slate-300">Eyob is available for remote data analyst, business-intelligence and selected freelance analytics opportunities.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Contact Me</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">View Resume Page</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
