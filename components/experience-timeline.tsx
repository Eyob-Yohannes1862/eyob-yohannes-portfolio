import { experience } from "@/content/experience";

export function ExperienceTimeline() {
  return (
    <div className="grid gap-5">
      {experience.map((item) => (
        <article key={item.role} className="surface grid gap-5 rounded-lg p-6 md:grid-cols-[220px_1fr]">
          <div>
            <p className="font-mono text-sm font-semibold text-teal">{item.period}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink dark:text-white">{item.role}</h3>
          </div>
          <ul className="grid gap-2 text-sm leading-7 text-muted dark:text-slate-300 sm:grid-cols-2">
            {item.items.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
