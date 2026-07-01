import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="border-b border-line bg-[radial-gradient(circle_at_82%_18%,rgba(15,118,110,0.10),transparent_34%),linear-gradient(180deg,#ffffff_0%,#f7f8f6_100%)] py-14 dark:border-white/10 dark:bg-none">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="mb-4 text-lg font-semibold text-ink dark:text-white">{siteConfig.name}</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
            Data Analyst turning complex data into clear decisions
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-slate-300">
            I use Power BI, SQL, Excel and Tableau to structure messy data, build decision-ready dashboards and explain what the evidence means in clear business language.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">View My Projects</ButtonLink>
            <ButtonLink href={siteConfig.resume.url} variant="secondary" download ariaLabel={siteConfig.resume.label}>Download Resume</ButtonLink>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted dark:text-slate-300">
            <a className="focus-ring rounded-sm hover:text-teal" href={siteConfig.social.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="focus-ring rounded-sm hover:text-teal" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="focus-ring rounded-sm hover:text-teal" href="/contact">Contact Me</a>
          </div>
        </div>
        <div className="surface overflow-hidden rounded-lg p-4">
          <div className="grid gap-4 sm:grid-cols-[160px_1fr] lg:grid-cols-1">
            <Image
              className="aspect-[4/5] w-full rounded-md object-cover"
              src={siteConfig.profilePhoto.src}
              alt={siteConfig.profilePhoto.alt}
              width={500}
              height={625}
              priority
            />
            <div className="rounded-md bg-paper p-5 dark:bg-white/5">
              <p className="text-sm font-semibold text-ink dark:text-white">{siteConfig.title}</p>
              <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">{siteConfig.location}</p>
              <p className="mt-3 border-t border-line pt-3 text-sm leading-7 text-muted dark:border-white/10 dark:text-slate-300">{siteConfig.availability}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
