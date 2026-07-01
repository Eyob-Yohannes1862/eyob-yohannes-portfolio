import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
};

export function ButtonLink({ href, children, variant = "primary", external, download, ariaLabel }: ButtonLinkProps) {
  const className = variant === "primary" ? "button-primary" : "button-secondary";
  if (external || download) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer" download={download} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
