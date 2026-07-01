import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white/60 py-12 dark:border-white/10 dark:bg-white/5">
      <div className="container-page grid gap-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-ink dark:text-white">{siteConfig.name}</p>
          <p className="mt-2 text-sm font-medium text-muted dark:text-slate-300">{siteConfig.title}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted dark:text-slate-300">
            I turn complex operational, financial and legal data into clear dashboards, defensible insights and practical business decisions.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink dark:text-white">Contact</p>
          <div className="mt-4 grid gap-2 text-sm text-muted dark:text-slate-300">
            <a className="focus-ring rounded-sm hover:text-teal" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a className="focus-ring rounded-sm hover:text-teal" href={siteConfig.social.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="focus-ring rounded-sm hover:text-teal" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="focus-ring rounded-sm hover:text-teal" href={siteConfig.resume.url} target="_blank" rel="noreferrer" download aria-label={siteConfig.resume.label}>Resume</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink dark:text-white">Explore</p>
          <div className="mt-4 grid gap-2 text-sm text-muted dark:text-slate-300">
            <Link className="focus-ring rounded-sm hover:text-teal" href="/projects">Projects</Link>
            <Link className="focus-ring rounded-sm hover:text-teal" href="/services">Services</Link>
            <Link className="focus-ring rounded-sm hover:text-teal" href="/contact">Contact</Link>
          </div>
          <p className="mt-6 text-xs text-muted dark:text-slate-400">Copyright {new Date().getFullYear()} Eyob Yohannes.</p>
        </div>
      </div>
    </footer>
  );
}
