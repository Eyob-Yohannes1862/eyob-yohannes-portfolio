import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { insights } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Planned writing by Eyob Yohannes on dashboard design, evidence, KPI definitions and legal analytics."
};

export default function InsightsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title="Insights" description="The site is prepared for Markdown or MDX articles. No generic filler articles are published." />
        <div className="surface rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-ink dark:text-white">Planned topics</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {insights.map((topic) => (
              <div key={topic} className="rounded-md border border-line bg-paper p-4 text-sm font-medium text-ink dark:border-white/10 dark:bg-white/5 dark:text-white">
                {topic}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-muted dark:text-slate-300">
            Articles will appear here when they are ready. Until then, the project case studies provide the strongest evidence of analytical approach.
          </p>
        </div>
      </div>
    </section>
  );
}
