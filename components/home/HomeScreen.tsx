"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ChapterBanner from "@/components/home/ChapterBanner";
import CourseSwitcherSheet from "@/components/home/CourseSwitcherSheet";
import GameMap from "@/components/home/GameMap";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";
import { getAllCourses } from "@/lib/mockCourses";
import {
  getLocalOnboardingSnapshot,
  getServerLocalOnboardingSnapshot,
  parseLocalOnboardingSnapshot,
  subscribeToLocalOnboarding,
} from "@/lib/localOnboarding";
import {
  deriveHomeScreenData,
  deriveTopStats,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  selectCourse,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

export default function HomeScreen() {
  const [courseSwitcherOpen, setCourseSwitcherOpen] = useState(false);
  const onboardingSnapshot = useSyncExternalStore(
    subscribeToLocalOnboarding,
    getLocalOnboardingSnapshot,
    getServerLocalOnboardingSnapshot
  );
  const onboardingState = useMemo(
    () => parseLocalOnboardingSnapshot(onboardingSnapshot),
    [onboardingSnapshot]
  );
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
  const screenData = useMemo(() => deriveHomeScreenData(progress), [progress]);
  const courses = useMemo(() => getAllCourses(), []);

  function handleSelectCourse(courseId: (typeof courses)[number]["id"]) {
    selectCourse(courseId);
    setCourseSwitcherOpen(false);
  }

  if (!onboardingState.completed) {
    return <OnboardingFlow />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef1f6] p-6">
      <div className="relative">
        <AppShell
          topBar={
            <TopStatsBar
              stats={topStats}
              onCourseClick={() => setCourseSwitcherOpen(true)}
            />
          }
          bottomBar={<BottomTabBar activeTab="home" />}
        >
          <div className="px-4 pt-4 pb-6">
            <ChapterBanner chapter={screenData.chapter} />
            <GameMap
              nodes={screenData.nodes}
              entryNotice={screenData.entryNotice}
            />
          </div>
        </AppShell>

        {courseSwitcherOpen ? (
          <CourseSwitcherSheet
            courses={courses}
            selectedCourseId={progress.selectedCourseId}
            onSelectCourse={handleSelectCourse}
            onClose={() => setCourseSwitcherOpen(false)}
          />
        ) : null}
      </div>
    </main>
  );
}
