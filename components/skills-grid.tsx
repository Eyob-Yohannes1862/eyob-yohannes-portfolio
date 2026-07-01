import { skillGroups } from "@/content/skills";

export function SkillsGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {skillGroups.map((group) => (
        <section key={group.title} className="surface rounded-lg p-6">
          <h3 className="text-xl font-semibold text-ink dark:text-white">{group.title}</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span key={skill} className="rounded-md border border-line bg-paper px-3 py-2 text-sm text-muted dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
