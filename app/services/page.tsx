import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Freelance analytics support from Eyob Yohannes for dashboards, data cleaning, SQL reporting, KPI design and legal analytics."
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container-page">
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl">
          Analytics support for organisations that need clarity, not more reporting noise
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted dark:text-slate-300">
          Focused reporting and analytical support for organisations that need decision-ready dashboards, clean data and clearly defined metrics.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => <ServiceCard key={service.title} {...service} />)}
        </div>
        <div className="mt-10 rounded-lg border border-teal/25 bg-teal/10 p-6 text-sm leading-7 text-teal">
          Legal analytics services involve data structuring and reporting. They do not replace jurisdiction-specific legal advice.
        </div>
        <div className="mt-8">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </div>
      </div>
    </section>
  );
}
