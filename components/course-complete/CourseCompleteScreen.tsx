"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/shell/AppShell";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ScreenHeader from "@/components/navigation/ScreenHeader";
import {
  deriveCourseCompleteScreenData,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  replayCourse,
  selectCourse,
  subscribeToLocalProgress,
} from "@/lib/localProgress";
import type { CourseId } from "@/lib/mockCourses";

type CourseCompleteScreenProps = {
  courseId: CourseId;
};

export default function CourseCompleteScreen({
  courseId,
}: CourseCompleteScreenProps) {
  const router = useRouter();
  const progressSnapshot = useSyncExternalStore(
    subscribeToLocalProgress,
    getLocalProgressSnapshot,
    getServerLocalProgressSnapshot
  );
  const progress = useMemo(
    () => parseLocalProgressSnapshot(progressSnapshot),
    [progressSnapshot]
  );
  const screenData = useMemo(
    () => deriveCourseCompleteScreenData(progress, courseId),
    [courseId, progress]
  );

  function handleReplayCourse() {
    const nextProgress = replayCourse(courseId);
    const nextLessonId = nextProgress.courseProgressById[courseId].currentLessonId;

    if (nextLessonId) {
      router.push(`/lesson/${nextLessonId}`);
      return;
    }

    router.push("/");
  }

  function handleSwitchCourse(nextCourseId: CourseId) {
    selectCourse(nextCourseId);
    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef1f6] p-6">
      <AppShell
        topBar={<TopStatsBar stats={screenData.stats} />}
        bottomBar={<BottomTabBar activeTab="home" />}
      >
        <ScreenHeader
          title="Course Complete"
          subtitle={screenData.courseTitle}
          backHref="/"
          backLabel="Back Home"
        />

        <div className="px-4 pt-4 pb-6">
          <div className="rounded-[28px] bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <div className="inline-flex rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#15803d]">
              Course Complete
            </div>

            <h2 className="mt-5 text-[28px] font-extrabold leading-tight text-[#0f172a]">
              {screenData.courseTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              {screenData.completionMessage}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Lessons
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  {screenData.completedLessonsCount}/{screenData.totalLessonsCount}
                </p>
              </div>
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Outputs
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  {screenData.outputCount}
                </p>
              </div>
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Status
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  {screenData.currentLessonLabel}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={handleReplayCourse}
                className="w-full rounded-[20px] bg-[#7c3aed] px-4 py-4 text-sm font-bold text-white shadow-[0_14px_30px_rgba(124,58,237,0.28)] transition hover:bg-[#6d28d9]"
              >
                Replay Course
              </button>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/"
                  className="rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-4 text-center text-sm font-bold text-[#475569] transition hover:bg-[#f8fafc]"
                >
                  Back Home
                </Link>
                <Link
                  href="/progress"
                  className="rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-4 text-center text-sm font-bold text-[#475569] transition hover:bg-[#f8fafc]"
                >
                  View Progress
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-[28px] bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94a3b8]">
              Switch Course
            </p>
            <h3 className="mt-2 text-lg font-extrabold text-[#0f172a]">
              Try another AI skill track
            </h3>

            <div className="mt-4 space-y-3">
              {screenData.otherCourses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => handleSwitchCourse(course.id)}
                  className="w-full rounded-[22px] border border-[#e2e8f0] bg-white px-4 py-4 text-left transition hover:border-[#c4b5fd] hover:bg-[#f8fafc]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#334155]">
                        {course.title}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                        {course.stageLabel}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eef2ff] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#6d28d9]">
                      Switch Course
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#475569]">
                    {course.chapterTitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </AppShell>
    </main>
  );
}
