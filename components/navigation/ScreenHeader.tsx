import Link from "next/link";

type ScreenHeaderProps = {
  title: string;
  subtitle: string;
  backHref: string;
  backLabel: string;
};

export default function ScreenHeader({
  title,
  subtitle,
  backHref,
  backLabel,
}: ScreenHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-4">
      <Link
        href={backHref}
        className="app-secondary-button px-3 py-2 text-sm text-[var(--app-text)]"
      >
        {backLabel}
      </Link>

      <div className="min-w-0 text-center">
        <p className="app-section-eyebrow">{subtitle}</p>
        <h1 className="mt-1 truncate text-base font-extrabold text-[var(--app-text-strong)]">
          {title}
        </h1>
      </div>

      <div className="w-[76px]" aria-hidden="true" />
    </div>
  );
}
