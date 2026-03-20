"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  deriveProfileScreenData,
  deriveTopStats,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

export default function ProfileScreen() {
  const progressSnapshot = useSyncExternalStore(
    subscribeToLocalProgress,
    getLocalProgressSnapshot,
    getServerLocalProgressSnapshot
  );
  const progress = useMemo(
    () => parseLocalProgressSnapshot(progressSnapshot),
    [progressSnapshot]
  );
  const topStats = useMemo(() => deriveTopStats(progress), [progress]);
  const screenData = useMemo(
    () => deriveProfileScreenData(progress),
    [progress]
  );

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={<TopStatsBar stats={topStats} />}
        bottomBar={<BottomTabBar activeTab="profile" />}
      >
        <div className="space-y-4 px-4 pt-4 pb-6">
          <div className="app-card app-hero-surface rounded-[28px] bg-[linear-gradient(135deg,#7c3aed_0%,#d946ef_52%,#fb7185_100%)] px-5 py-5 shadow-[0_24px_46px_rgba(217,70,239,0.28)]">
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/16 text-2xl font-extrabold text-white shadow-[0_14px_28px_rgba(15,23,42,0.14)]">
                  {screenData.username.slice(0, 1)}
                </div>
                <div>
                  <p className="app-hero-eyebrow">{screenData.joinLabel}</p>
                  <h1 className="mt-1 text-[30px] font-extrabold leading-none tracking-[-0.02em] text-white">
                    {screenData.username}
                  </h1>
                  <p className="mt-2 max-w-[240px] text-sm leading-6 text-white/82">
                    {screenData.headline}
                  </p>
                </div>
              </div>

              <Link
                href="/settings"
                aria-label="Open settings"
                className="rounded-full border border-white/20 bg-white/14 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_20px_rgba(15,23,42,0.12)] transition hover:bg-white/18"
              >
                Settings
              </Link>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Learning Stats"
              title="Learning summary"
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="app-card-soft px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Total XP
                </p>
                <p className="mt-2 text-2xl font-extrabold text-[#7c3aed]">
                  {screenData.totalXp}
                </p>
              </div>
              <div className="app-card-soft px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Streak
                </p>
                <p className="mt-2 text-2xl font-extrabold text-[#f97316]">
                  {screenData.streakDays} days
                </p>
              </div>
              <div className="app-card-soft px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Lessons
                </p>
                <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
                  {screenData.completedLessonsCount}/{screenData.totalLessonsCount}
                </p>
              </div>
              <div className="app-card-soft px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Current Course
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  {screenData.currentCourse}
                </p>
                <p className="mt-1 text-xs text-[#64748b]">
                  Next lesson: {screenData.currentLessonLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Achievements" title="Badges" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {screenData.badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`rounded-[22px] border px-3 py-4 text-center ${
                    badge.unlocked
                      ? "border-[#bbf7d0] bg-[#ecfeff]"
                      : "border-[var(--app-border-soft)] bg-[var(--app-surface-soft)]"
                  }`}
                >
                  <div
                    className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold ${
                      badge.unlocked
                        ? "bg-[#22c55e] text-white"
                        : "bg-[#e2e8f0] text-[#94a3b8]"
                    }`}
                  >
                    {badge.unlocked ? "ON" : "OFF"}
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#334155]">
                    {badge.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#64748b]">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Recent Outputs"
              title="Recent projects"
            />
            <div className="mt-4 space-y-3">
              {screenData.recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="app-card-soft px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-[#334155]">
                      {project.title}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      {project.lessonLabel}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#475569]">
                    {project.preview}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppShell>
    </main>
  );
}
