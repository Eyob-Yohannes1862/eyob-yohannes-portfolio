export function CredentialCard({ name, issuer, skills }: { name: string; issuer: string; skills: string[] }) {
  return (
    <article className="rounded-lg border border-line bg-white/75 p-5 dark:border-white/10 dark:bg-white/5">
      <h3 className="text-base font-semibold leading-snug text-ink dark:text-white">{name}</h3>
      <p className="mt-2 text-sm text-muted dark:text-slate-300">{issuer}</p>
      <p className="mt-4 font-mono text-xs text-teal">{skills.join(" / ")}</p>
    </article>
  );
}
