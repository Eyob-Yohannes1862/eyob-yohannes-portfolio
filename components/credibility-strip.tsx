const items = [
  "3 end-to-end analytics projects",
  "Power BI, SQL, Excel and Tableau",
  "Financial, operational and legal analytics",
  "Legal advisory and evidence-review background",
  "English and Amharic",
  "Available for remote work"
];

export function CredibilityStrip() {
  return (
    <section className="border-b border-line bg-white/70 py-5 dark:border-white/10 dark:bg-white/5" aria-label="Professional credibility">
      <div className="container-page grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item} className="rounded-md border border-line bg-paper px-4 py-3 text-sm font-medium text-ink dark:border-white/10 dark:bg-white/5 dark:text-white">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
