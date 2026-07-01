"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/content/projects";

const filters = ["All", "Financial analytics", "Operations analytics", "Legal analytics", "Power BI", "SQL"];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((project) => project.filters.includes(active));

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Project filters">
        {filters.map((filter) => (
          <button key={filter} className={`focus-ring rounded-md border px-4 py-2 text-sm font-semibold transition ${active === filter ? "border-teal bg-teal text-white" : "border-line bg-white text-muted hover:text-teal dark:border-white/10 dark:bg-white/5 dark:text-slate-300"}`} type="button" onClick={() => setActive(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <div className="grid gap-7">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
