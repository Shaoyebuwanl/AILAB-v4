import Link from "next/link";
import type { ReactNode } from "react";

type ActionButtonTone = "primary" | "secondary" | "soft";

type ActionButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  tone?: ActionButtonTone;
  className?: string;
  block?: boolean;
};

const toneClassMap: Record<ActionButtonTone, string> = {
  primary: "app-primary-button",
  secondary: "app-secondary-button",
  soft: "app-soft-button",
};

export default function ActionButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  tone = "primary",
  className = "",
  block = false,
}: ActionButtonProps) {
  const classes = `${toneClassMap[tone]} ${block ? "w-full" : ""} px-4 py-4 text-center ${disabled ? "cursor-not-allowed opacity-55" : ""} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
