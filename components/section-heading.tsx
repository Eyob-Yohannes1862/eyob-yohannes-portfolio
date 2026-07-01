type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-9 max-w-3xl">
      {label ? <p className="eyebrow mb-3">{label}</p> : null}
      <h2 className="text-3xl font-semibold leading-tight text-ink dark:text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-muted dark:text-slate-300">{description}</p> : null}
    </div>
  );
}
