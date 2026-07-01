export function ServiceCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="surface rounded-lg p-6">
      <h3 className="text-xl font-semibold text-ink dark:text-white">{title}</h3>
      <ul className="mt-5 grid gap-2 text-sm leading-7 text-muted dark:text-slate-300">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}
