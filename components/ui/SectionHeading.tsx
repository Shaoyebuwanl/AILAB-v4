type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  tone?: "default" | "inverse" | "hero";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  tone = "default",
}: SectionHeadingProps) {
  const eyebrowClassName =
    tone === "inverse"
      ? "text-white/65"
      : tone === "hero"
      ? "app-hero-eyebrow"
      : "app-section-eyebrow";
  const titleClassName =
    tone === "inverse"
      ? "text-lg font-extrabold text-white"
      : tone === "hero"
      ? "app-hero-title"
      : "app-section-title";
  const descriptionClassName =
    tone === "inverse"
      ? "text-sm leading-7 text-white/75"
      : tone === "hero"
      ? "app-hero-copy"
      : "app-body-copy";

  return (
    <div className={className}>
      <p className={eyebrowClassName}>{eyebrow}</p>
      <h2 className={`${titleClassName} mt-1`}>{title}</h2>
      {description ? (
        <p className={`${descriptionClassName} mt-2`}>{description}</p>
      ) : null}
    </div>
  );
}
