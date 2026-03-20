"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ActionButton from "@/components/ui/ActionButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { mockGroupsData } from "@/lib/mockGroupsData";
import {
  deriveGroupsScreenData,
  deriveTopStats,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

type CheerState = Record<string, number>;

function getActionBadge(action: "completed" | "streak" | "shared") {
  if (action === "completed") {
    return { label: "Lesson Complete", color: "bg-[#dcfce7] text-[#15803d]" };
  }

  if (action === "streak") {
    return { label: "Streak Win", color: "bg-[#ffedd5] text-[#ea580c]" };
  }

  return { label: "Shared Output", color: "bg-[#e0f2fe] text-[#0369a1]" };
}

export default function GroupsScreen() {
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
  const screenData = useMemo(() => deriveGroupsScreenData(progress), [progress]);
  const [cheers, setCheers] = useState<CheerState>(() =>
    Object.fromEntries(
      mockGroupsData.feed.map((item) => [item.id, item.cheers])
    )
  );

  function handleCheer(itemId: string) {
    setCheers((current) => ({
      ...current,
      [itemId]: (current[itemId] ?? 0) + 1,
    }));
  }

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={<TopStatsBar stats={topStats} />}
        bottomBar={<BottomTabBar activeTab="groups" />}
      >
        <div className="space-y-4 px-4 pt-4 pb-6">
          <div className="app-card relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#ecfccb_0%,#86efac_46%,#fef08a_100%)] px-5 py-5 shadow-[0_22px_42px_rgba(101,163,13,0.18)]">
            <div className="absolute right-[-18px] top-[-18px] h-28 w-28 rounded-full bg-white/24 blur-2xl" />
            <div className="absolute bottom-[-34px] left-[-14px] h-24 w-32 rounded-full bg-[#7c3aed]/10 blur-2xl" />
            <div className="relative">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#3f6212]">
                Add Friends
              </p>
              <h1 className="mt-2 text-[30px] font-extrabold leading-[1.04] tracking-[-0.02em] text-[#14532d]">
                {mockGroupsData.inviteTitle}
              </h1>
              <p className="mt-3 max-w-[280px] text-sm leading-6 text-[#365314]">
                {mockGroupsData.inviteBody}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <ActionButton
                type="button"
                tone="primary"
                className="bg-[linear-gradient(135deg,#65a30d_0%,#4d7c0f_100%)] shadow-[0_14px_28px_rgba(101,163,13,0.22)]"
              >
                {mockGroupsData.inviteCta}
              </ActionButton>
              <p className="app-section-eyebrow text-[#4d7c0f]">
                Active course: {screenData.currentCourse}
              </p>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Community Feed"
              title="Learning activity"
              description={`Small wins keep momentum going. You have ${screenData.completedLessonsCount} lessons complete, a ${screenData.streakDays}-day streak, and ${screenData.totalXp} XP so far.`}
            />

            <div className="mt-4 space-y-3">
              {mockGroupsData.feed.map((item) => {
                const badge = getActionBadge(item.action);

                return (
                  <div
                    key={item.id}
                    className="app-card-soft px-4 py-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div
                          className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${badge.color}`}
                        >
                          {badge.label}
                        </div>
                        <p className="mt-3 text-sm font-semibold text-[#334155]">
                          <span className="font-extrabold">{item.name}</span>{" "}
                          {item.detail}
                        </p>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                          {item.timeLabel}
                        </p>
                      </div>

                      <ActionButton
                        type="button"
                        tone="secondary"
                        onClick={() => handleCheer(item.id)}
                        className="px-3 py-2 text-xs text-[#6d28d9]"
                      >
                        Cheer
                      </ActionButton>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 rounded-[18px] border border-white/80 bg-white px-4 py-3">
                      <p className="text-sm text-[#475569]">
                        Send a quick cheer to keep the group moving.
                      </p>
                      <p className="text-sm font-bold text-[#16a34a]">
                        {cheers[item.id] ?? item.cheers} cheers
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AppShell>
    </main>
  );
}
