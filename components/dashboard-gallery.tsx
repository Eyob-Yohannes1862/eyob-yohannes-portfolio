"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content/projects";

export function DashboardGallery({ project }: { project: Project }) {
  const [active, setActive] = useState<Project["gallery"][number] | null>(null);

  return (
    <div>
      <div className="grid gap-5">
        {project.gallery.map((image) => (
          <figure key={image.src} className="surface overflow-hidden rounded-lg">
            <button className="focus-ring block w-full text-left" type="button" onClick={() => setActive(image)} aria-label={`Expand ${image.caption}`}>
              <Image className="w-full object-cover" src={image.src} alt={image.alt} width={1400} height={820} loading="eager" />
            </button>
            <figcaption className="border-t border-line px-5 py-3 text-sm font-medium text-muted dark:border-white/10 dark:text-slate-300">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      {active ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4" role="dialog" aria-modal="true" aria-label={active.caption}>
          <div className="max-h-[92vh] w-full max-w-6xl overflow-auto rounded-lg bg-white p-3 dark:bg-[#101826]">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink dark:text-white">{active.caption}</p>
              <button className="button-secondary min-h-0 px-3 py-2" type="button" onClick={() => setActive(null)}>Close</button>
            </div>
            <Image className="h-auto w-full rounded-md" src={active.src} alt={active.alt} width={1600} height={950} loading="eager" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
