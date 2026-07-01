export function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="surface rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-ink dark:text-white">{title}</h2>
      <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted dark:text-slate-300">
        {items.map((item) => <li key={item} className="border-l-2 border-teal/35 pl-4">{item}</li>)}
      </ul>
    </section>
  );
}

export function ProcessRail({ items }: { items: string[] }) {
  return (
    <section className="surface rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-ink dark:text-white">Process</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item} className="rounded-md border border-line bg-paper p-4 text-sm font-medium text-ink dark:border-white/10 dark:bg-white/5 dark:text-white">
            <span className="font-mono text-xs text-teal">{String(index + 1).padStart(2, "0")}</span>
            <span className="mt-2 block">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function KpiDefinitions({ items }: { items: { name: string; definition: string }[] }) {
  return (
    <section className="surface rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-ink dark:text-white">KPI Definitions</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.name} className="rounded-md border border-line bg-paper p-4 dark:border-white/10 dark:bg-white/5">
            <h3 className="font-semibold text-ink dark:text-white">{item.name}</h3>
            <p className="mt-2 text-sm leading-7 text-muted dark:text-slate-300">{item.definition}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
