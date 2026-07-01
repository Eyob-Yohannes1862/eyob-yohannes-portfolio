import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Eyob Yohannes for data analyst roles, business-intelligence work and selected freelance analytics projects."
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <h1 className="text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl">Have an analyst role or reporting problem to solve?</h1>
          <p className="mt-6 text-lg leading-8 text-muted dark:text-slate-300">
            I am available for remote data analyst, business-intelligence and selected freelance analytics opportunities.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-muted dark:text-slate-300">
            <a className="text-teal" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a className="text-teal" href={siteConfig.social.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-teal" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <p>{siteConfig.location}</p>
            <p>{siteConfig.availability}</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
