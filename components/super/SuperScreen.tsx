"use client";

import { useMemo, useSyncExternalStore } from "react";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ActionButton from "@/components/ui/ActionButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { mockSuperData } from "@/lib/mockSuperData";
import {
  deriveCoachUsageState,
  deriveGroupsScreenData,
  deriveTopStats,
  getSubscriptionState,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

export default function SuperScreen() {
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
  const subscriptionState = useMemo(
    () => getSubscriptionState(progress.subscriptionPlan),
    [progress.subscriptionPlan]
  );
  const coachUsage = useMemo(() => deriveCoachUsageState(progress), [progress]);

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={<TopStatsBar stats={topStats} />}
        bottomBar={<BottomTabBar activeTab="super" />}
      >
        <div className="space-y-4 px-4 pt-4 pb-6">
          <div className="app-card app-hero-surface rounded-[28px] bg-[linear-gradient(135deg,#312e81_0%,#4338ca_42%,#2563eb_100%)] px-5 py-5 shadow-[0_24px_48px_rgba(49,46,129,0.28)]">
            <SectionHeading
              eyebrow="Current Plan"
              title={subscriptionState.planLabel}
              tone="hero"
            />
            <p className="relative mt-4 text-3xl font-extrabold text-white">
              {subscriptionState.isSuper
                ? mockSuperData.superPlan.priceLabel
                : mockSuperData.currentPlan.priceLabel}
            </p>
            <p className="relative mt-3 max-w-[280px] text-sm leading-6 text-white/80">
              {subscriptionState.isSuper
                ? mockSuperData.superPlan.description
                : mockSuperData.currentPlan.description}
            </p>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Upgrade"
              title={mockSuperData.superPlan.name}
            />
            <p className="mt-3 text-3xl font-extrabold text-[#0f172a]">
              {mockSuperData.superPlan.priceLabel}
            </p>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              {mockSuperData.superPlan.description}
            </p>
            <div className="app-card-soft mt-4 px-4 py-3 text-sm text-[#475569]">
              You currently have {progress.energyCurrent}/{subscriptionState.energyMax} energy, {coachUsage.limitLabel.toLowerCase()}, and your active course is {screenData.currentCourse}.
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Free vs Super" title="What changes" />
            <div className="mt-4 space-y-3">
              {mockSuperData.comparison.map((item) => (
                <div
                  key={item.label}
                  className="app-card-soft px-4 py-4"
                >
                  <p className="text-sm font-bold text-[#334155]">{item.label}</p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-[18px] border border-white/90 bg-white px-3 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                        Free
                      </p>
                      <p className="mt-2 text-sm text-[#475569]">{item.free}</p>
                    </div>
                    <div className="rounded-[18px] border border-[#ddd6fe] bg-[#f5f3ff] px-3 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7c3aed]">
                        Super
                      </p>
                      <p className="mt-2 text-sm text-[#5b21b6]">{item.super}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="AI Coach"
              title={mockSuperData.coachUsage.title}
            />
            <div className="mt-4 grid grid-cols-1 gap-3">
              <div className="app-card-soft px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Free usage
                </p>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  {mockSuperData.coachUsage.free}
                </p>
              </div>
              <div className="rounded-[22px] border border-[#ddd6fe] bg-[#f5f3ff] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7c3aed]">
                  Super usage
                </p>
                <p className="mt-2 text-sm leading-6 text-[#5b21b6]">
                  {mockSuperData.coachUsage.super}
                </p>
              </div>
            </div>
          </div>

          <div className="app-card rounded-[28px] bg-[linear-gradient(135deg,#111827_0%,#312e81_55%,#2563eb_100%)] px-5 py-5 text-white shadow-[0_18px_38px_rgba(49,46,129,0.2)]">
            <SectionHeading
              eyebrow="Upgrade Reason"
              title={mockSuperData.ctaTitle}
              description={mockSuperData.ctaBody}
              tone="inverse"
            />
            <div className="mt-4 flex items-center gap-3">
              <ActionButton
                type="button"
                tone="primary"
                className="bg-[linear-gradient(135deg,#facc15_0%,#f59e0b_100%)] px-4 py-3 text-[#1f2937] shadow-[0_14px_28px_rgba(250,204,21,0.26)]"
              >
                {mockSuperData.ctaPrimary}
              </ActionButton>
              <ActionButton
                type="button"
                tone="secondary"
                className="border-white/20 bg-transparent px-4 py-3 text-white"
              >
                {mockSuperData.ctaSecondary}
              </ActionButton>
            </div>
          </div>
        </div>
      </AppShell>
    </main>
  );
}
