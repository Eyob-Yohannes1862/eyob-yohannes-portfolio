import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { ListBlock, ProcessRail, KpiDefinitions } from "@/components/case-study-blocks";
import { DashboardGallery } from "@/components/dashboard-gallery";
import { getProject } from "@/content/projects";

export function ProjectPageTemplate({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    isBasedOn: project.repository,
    keywords: project.tools.join(", ")
  };

  return (
    <>
      <section className="border-b border-line bg-white/70 py-14 dark:border-white/10 dark:bg-white/5">
        <div className="container-page">
          <p className="eyebrow">{project.category}</p>
          <h1 className="mt-4 max-w-5xl text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted dark:text-slate-300">{project.summary}</p>
          <p className="mt-5 max-w-3xl rounded-md border border-teal/25 bg-teal/10 p-4 text-sm leading-7 text-teal">{project.syntheticNotice}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={project.repository} external>View GitHub Repository</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Contact Me</ButtonLink>
          </div>
        </div>
      </section>
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[0.72fr_0.28fr]">
        <div className="grid gap-8">
          <section className="surface rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-ink dark:text-white">Overview</h2>
            <p className="mt-4 text-base leading-8 text-muted dark:text-slate-300">{project.overview}</p>
          </section>
          <ListBlock title="Data" items={project.data} />
          <ListBlock title="My role" items={project.role} />
          {project.process ? <ProcessRail items={project.process} /> : null}
          {project.kpis ? <KpiDefinitions items={project.kpis} /> : null}
          <section>
            <h2 className="mb-5 text-2xl font-semibold text-ink dark:text-white">Dashboard gallery</h2>
            <DashboardGallery project={project} />
          </section>
          <ListBlock title="Findings" items={project.findings} />
          <ListBlock title="Recommendations" items={project.recommendations} />
          {project.ethicalSafeguards ? (
            <section className="rounded-lg border border-teal/25 bg-teal/10 p-6">
              <h2 className="text-2xl font-semibold text-ink dark:text-white">Ethical safeguards</h2>
              <p className="mt-4 text-sm leading-7 text-muted dark:text-slate-300">The dashboard is designed to organise professional attention. It does not determine liability, recommend settlement or predict a judicial outcome.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.ethicalSafeguards.map((item) => <span key={item} className="rounded-md border border-teal/25 bg-white/70 px-3 py-2 text-sm text-teal dark:bg-white/5">{item}</span>)}
              </div>
            </section>
          ) : null}
          <ListBlock title="Limitations" items={project.limitations} />
          <section className="surface rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-ink dark:text-white">Repository links</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.repositoryLinks.map((link) => (
                <a key={link.label} className="focus-ring rounded-md border border-line bg-paper px-4 py-3 text-sm font-semibold text-ink hover:text-teal dark:border-white/10 dark:bg-white/5 dark:text-white" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="surface rounded-lg p-5">
            <h2 className="text-lg font-semibold text-ink dark:text-white">Business question</h2>
            <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">{project.businessQuestion}</p>
          </div>
          <div className="surface rounded-lg p-5">
            <h2 className="text-lg font-semibold text-ink dark:text-white">Project scale</h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted dark:text-slate-300">{project.scale.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="surface rounded-lg p-5">
            <h2 className="text-lg font-semibold text-ink dark:text-white">Tools</h2>
            <div className="mt-3 flex flex-wrap gap-2">{project.tools.map((tool) => <span key={tool} className="rounded-md bg-paper px-2 py-1 text-xs text-muted dark:bg-white/5 dark:text-slate-300">{tool}</span>)}</div>
          </div>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
