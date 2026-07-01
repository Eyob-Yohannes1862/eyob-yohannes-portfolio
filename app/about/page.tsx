import type { Metadata } from "next";
import Image from "next/image";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Eyob Yohannes, a data analyst with a legal advisory and evidence-review background."
};

export default function AboutPage() {
  return (
    <>
      <section className="section border-b border-line bg-white/70 dark:border-white/10 dark:bg-white/5">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Image className="aspect-[4/5] rounded-lg object-cover shadow-soft" src={siteConfig.profilePhoto.src} alt={siteConfig.profilePhoto.alt} width={520} height={650} />
          <div>
            <h1 className="text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl">Evidence review, clear reasoning and analytical reporting</h1>
            <div className="mt-6 grid gap-5 text-base leading-8 text-muted dark:text-slate-300">
              <p>I began my career in law, where the work required disciplined evidence review, clear reasoning, risk identification and precise written communication. Those habits now shape how I approach data.</p>
              <p>I use Power BI, SQL, Excel and Tableau to structure messy information, define useful metrics, build dashboards and explain what the evidence supports and what it does not.</p>
              <p>I am particularly interested in operational reporting, financial analysis, legal data, risk, performance measurement and decision support.</p>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-muted dark:text-slate-300 sm:grid-cols-2">
              <p><strong className="text-ink dark:text-white">Location:</strong> {siteConfig.location}</p>
              <p><strong className="text-ink dark:text-white">Languages:</strong> English and Amharic</p>
              <p><strong className="text-ink dark:text-white">Education:</strong> Bachelor of Laws; postgraduate Peace and Security coursework; Computer Science coursework</p>
              <p><strong className="text-ink dark:text-white">Links:</strong> <a className="text-teal" href={siteConfig.social.github}>GitHub</a> / <a className="text-teal" href={siteConfig.social.linkedin}>LinkedIn</a></p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Experience timeline" />
          <ExperienceTimeline />
        </div>
      </section>
      <section className="section border-t border-line bg-white/65 dark:border-white/10 dark:bg-white/5">
        <div className="container-page">
          <SectionHeading title="Skills" />
          <SkillsGrid />
        </div>
      </section>
    </>
  );
}
