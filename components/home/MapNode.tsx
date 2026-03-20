import Link from "next/link";

type NodeStatus = "locked" | "available" | "current" | "completed";
type NodeType = "lesson" | "chest" | "video" | "checkpoint";

type MapNodeProps = {
  type: NodeType;
  status: NodeStatus;
  label?: string;
  blockedByEnergy?: boolean;
  href?: string;
};

const typeEmoji: Record<NodeType, string> = {
  lesson: "⭐",
  chest: "🎁",
  video: "🎬",
  checkpoint: "🏁",
};

export default function MapNode({
  type,
  status,
  label,
  blockedByEnergy = false,
  href,
}: MapNodeProps) {
  const isLocked = status === "locked";
  const isCurrent = status === "current";
  const isCompleted = status === "completed";
  const badgeLabel = blockedByEnergy
    ? "Need Energy"
    : isCurrent
      ? "Start"
      : isCompleted
        ? "Review"
        : isLocked
          ? "Locked"
          : null;
  const badgeClassName = blockedByEnergy
    ? "app-pill app-pill-warning"
    : isCurrent
      ? "app-pill app-pill-accent"
      : isCompleted
        ? "app-pill app-pill-success"
        : "app-pill app-pill-neutral";
  const labelClassName = blockedByEnergy
    ? "text-[#c2410c]"
    : isLocked
      ? "text-[#9ca3af]"
      : isCompleted
        ? "text-[#15803d]"
        : isCurrent
          ? "text-[#6d28d9]"
          : "text-[#6b7280]";
  const nodeClassName = `relative flex h-20 w-20 items-center justify-center rounded-full border-4 text-[28px] shadow-md transition ${
    isLocked
      ? "border-[#d1d5db] bg-[#e5e7eb] grayscale"
      : blockedByEnergy
        ? "cursor-not-allowed border-[#fdba74] bg-gradient-to-br from-[#fde68a] to-[#fb923c] opacity-90"
        : isCurrent
          ? "scale-110 border-[#f5d0fe] bg-gradient-to-br from-[#c084fc] via-[#a855f7] to-[#7c3aed] shadow-[0_18px_36px_rgba(124,58,237,0.35)]"
          : isCompleted
            ? "border-[#bbf7d0] bg-gradient-to-br from-[#86efac] to-[#22c55e] shadow-[0_14px_28px_rgba(34,197,94,0.22)]"
            : "border-[#ddd6fe] bg-white"
  }`;
  const linkLabel = blockedByEnergy
    ? label
      ? `${label} needs energy`
      : "Lesson needs energy"
    : isCompleted
      ? label
        ? `Review ${label}`
        : "Review lesson"
      : isCurrent
        ? label
          ? `Start ${label}`
          : "Start lesson"
        : label
          ? `Open ${label}`
          : "Open lesson";

  return (
    <div className="flex flex-col items-center">
      {href ? (
        <Link
          href={href}
          aria-label={linkLabel}
          className={`${nodeClassName} ${
            isCurrent ? "hover:scale-[1.12]" : "hover:-translate-y-0.5"
          }`}
        >
          <span>{typeEmoji[type]}</span>
          {isCompleted ? (
            <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-sm shadow-sm">
              ✓
            </span>
          ) : null}
        </Link>
      ) : (
        <button
          type="button"
          className={nodeClassName}
          disabled={isLocked || blockedByEnergy}
          aria-label={linkLabel}
        >
          <span>{typeEmoji[type]}</span>
          {isLocked ? (
            <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-sm shadow-sm">
              🔒
            </span>
          ) : null}
          {blockedByEnergy ? (
            <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-sm shadow-sm">
              ⚡
            </span>
          ) : null}
        </button>
      )}

      {badgeLabel ? <span className={`mt-2 ${badgeClassName}`}>{badgeLabel}</span> : null}

      {label ? (
        <span className={`mt-1 text-xs font-semibold ${labelClassName}`}>{label}</span>
      ) : null}
    </div>
  );
}
