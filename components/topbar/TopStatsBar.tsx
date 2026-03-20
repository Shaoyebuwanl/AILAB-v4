"use client";

type TopStats = {
  selectedCourse: string;
  streakDays: number;
  xp: number;
  energyCurrent: number;
  energyMax: number;
};

type TopStatsBarProps = {
  stats: TopStats;
  onCourseClick?: () => void;
};

function StatPill({
  icon,
  value,
}: {
  icon: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-[var(--app-border-soft)] bg-white/88 px-2.5 py-2 text-[12px] font-extrabold text-[var(--app-text)] shadow-[var(--app-shadow-soft)]">
      <span className="text-[14px] opacity-85">{icon}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

export default function TopStatsBar({
  stats,
  onCourseClick,
}: TopStatsBarProps) {
  const energyPercent = Math.max(
    0,
    Math.min(100, (stats.energyCurrent / stats.energyMax) * 100)
  );

  return (
    <div className="px-3 py-3">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <button
          type="button"
          onClick={onCourseClick}
          className="flex min-w-0 max-w-[130px] items-center gap-2 rounded-full border border-[#ddd6fe] bg-[linear-gradient(135deg,#f5f3ff_0%,#eef2ff_100%)] px-3 py-2 text-sm font-extrabold text-[var(--app-accent-strong)] shadow-[var(--app-shadow-soft)]"
        >
          <span className="shrink-0 text-base">🎬</span>
          <span className="min-w-0 truncate whitespace-nowrap">
            {stats.selectedCourse}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <StatPill icon="🔥" value={stats.streakDays} />
          <StatPill icon="💎" value={stats.xp} />

          <div className="flex items-center gap-1.5 rounded-full border border-[var(--app-border-soft)] bg-white/88 px-2.5 py-2 shadow-[var(--app-shadow-soft)]">
            <span className="text-[14px]">⚡</span>
            <div className="h-2 w-14 overflow-hidden rounded-full bg-[#e2e8f0]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#38bdf8_0%,#7c3aed_100%)]"
                style={{ width: `${energyPercent}%` }}
              />
            </div>
            <span className="text-[11px] font-extrabold tabular-nums text-[var(--app-text)]">
              {stats.energyCurrent}/{stats.energyMax}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
