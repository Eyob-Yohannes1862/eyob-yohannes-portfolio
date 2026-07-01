import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface overflow-hidden rounded-lg">
      <Link className="focus-ring block" href={`/projects/${project.slug}`} aria-label={`View case study: ${project.shortTitle}`}>
        <Image className="aspect-[16/9] w-full object-cover" src={project.gallery[0].src} alt={project.gallery[0].alt} width={1200} height={675} loading="eager" />
      </Link>
      <div className="p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="eyebrow">{project.category}</span>
          {project.featured ? <span className="rounded-full border border-teal/25 px-2 py-1 text-xs font-semibold text-teal">Differentiator</span> : null}
        </div>
        <h3 className="text-2xl font-semibold leading-tight text-ink dark:text-white">{project.shortTitle}</h3>
        <p className="mt-4 text-sm font-semibold text-ink dark:text-white">Business question</p>
        <p className="mt-2 text-sm leading-7 text-muted dark:text-slate-300">{project.businessQuestion}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-muted dark:text-slate-400">Dataset scale</p>
            <ul className="mt-2 space-y-1 text-sm text-muted dark:text-slate-300">
              {project.scale.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-muted dark:text-slate-400">Tools</p>
            <p className="mt-2 text-sm leading-7 text-muted dark:text-slate-300">{project.tools.slice(0, 5).join(", ")}</p>
          </div>
        </div>
        <p className="mt-5 rounded-md border border-line bg-paper p-4 text-sm leading-7 text-muted dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <span className="font-semibold text-ink dark:text-white">Supported finding: </span>{project.supportedFinding}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="button-primary" href={`/projects/${project.slug}`}>View Case Study</Link>
          <a className="button-secondary" href={project.repository} target="_blank" rel="noreferrer">View GitHub Repository</a>
        </div>
      </div>
    </article>
  );
}
