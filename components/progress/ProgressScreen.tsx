"use client";

import { useMemo, useSyncExternalStore } from "react";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  deriveProgressScreenData,
  deriveTopStats,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

export default function ProgressScreen() {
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
    () => deriveProgressScreenData(progress),
    [progress]
  );

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={<TopStatsBar stats={topStats} />}
        bottomBar={<BottomTabBar activeTab="progress" />}
      >
        <div className="space-y-4 px-4 pt-4 pb-6">
          <div className="app-card app-hero-surface rounded-[28px] bg-[linear-gradient(135deg,#2563eb_0%,#7c3aed_52%,#d946ef_100%)] px-5 py-5 shadow-[0_24px_46px_rgba(124,58,237,0.26)]">
            <SectionHeading
              eyebrow="Progress"
              title="Your learning progress"
              description={`See your streak, completed lessons, saved outputs, and the next step in ${screenData.courseName}.`}
              tone="hero"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="app-card p-4">
              <SectionHeading eyebrow="Daily Progress" title="Today" />
              <p className="mt-3 text-3xl font-extrabold text-[#7c3aed]">
                +{screenData.todayXp} XP
              </p>
              <p className="mt-2 text-sm text-[var(--app-text-muted)]">
                {screenData.completedLessonsCount}/{screenData.totalLessonsCount}{" "}
                lessons complete
              </p>
              <p className="mt-1 text-sm text-[var(--app-text-muted)]">
                Current lesson: {screenData.nextLessonLabel}
              </p>
            </div>

            <div className="app-card p-4">
              <SectionHeading eyebrow="Current Streak" title="Streak" />
              <p className="mt-3 text-3xl font-extrabold text-[#f97316]">
                {screenData.streakDays} days
              </p>
              <p className="mt-2 text-sm text-[var(--app-text-muted)]">
                Energy left today: {screenData.energyCurrent}/
                {screenData.energyMax}
              </p>
              <p className="mt-1 text-sm text-[var(--app-text-muted)]">
                Total XP: {screenData.xpTotal}
              </p>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Weekly Heatmap" title="Last 7 days" />
            <div className="mt-4 grid grid-cols-7 gap-2">
              {screenData.heatmapDays.map((day) => (
                <div key={day.label} className="text-center">
                  <div
                    className={`h-12 rounded-[16px] ${
                      day.level === 0
                        ? "bg-[#e5e7eb]"
                        : day.level === 1
                        ? "bg-[#bfdbfe]"
                        : day.level === 2
                        ? "bg-[#60a5fa]"
                        : "bg-[linear-gradient(180deg,#38bdf8_0%,#2563eb_100%)]"
                    }`}
                  />
                  <p className="mt-2 text-[11px] font-semibold text-[#94a3b8]">
                    {day.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Skill Progress"
              title={`${screenData.courseName} course`}
            />
            <div className="mt-4 space-y-4">
              {screenData.skillSummary.map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#334155]">
                      {skill.label}
                    </p>
                    <p className="text-sm font-bold text-[#7c3aed]">
                      {skill.percent}%
                    </p>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[#eef2f7]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#8b5cf6]"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Course Tracks" title="All courses" />
            <div className="mt-4 space-y-3">
              {screenData.courseSummaries.map((course) => (
                <div
                  key={course.courseId}
                  className="app-card-soft px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#334155]">
                      {course.courseName}
                    </p>
                    <p className="text-sm font-bold text-[#7c3aed]">
                      {course.completedLessonsCount}/{course.totalLessonsCount}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-[#64748b]">
                    Next lesson: {course.nextLessonLabel}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                    Saved outputs: {course.outputsCount}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Recent Rewards" title="Recent activity" />
            <div className="mt-4 space-y-3">
              {screenData.recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="app-card-soft flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#334155]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      {activity.label}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#16a34a]">
                    +{activity.xpEarned} XP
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
