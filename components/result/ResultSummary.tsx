"use client";

import { useRouter } from "next/navigation";
import { hasLessonMockData, type LessonMock } from "@/lib/mockLessonData";
import { useMemo, useSyncExternalStore } from "react";
import {
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

type ResultSummaryProps = {
  lesson: LessonMock;
  answer: string;
  nextLessonId: string | null;
};

export default function ResultSummary({
  lesson,
  answer,
  nextLessonId,
}: ResultSummaryProps) {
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

  function handleBackHome() {
    router.push("/");
  }

  function handleContinueNextLesson() {
    if (nextLessonId && hasLessonMockData(nextLessonId)) {
      router.push(`/lesson/${nextLessonId}`);
      return;
    }

    router.push("/");
  }

  return (
    <div className="space-y-4 rounded-[28px] bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
      <div className="inline-flex rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#15803d]">
        {lesson.result.completionLabel}
      </div>

      <h2 className="text-[30px] font-extrabold leading-tight text-[#0f172a]">
        {lesson.result.title}
      </h2>

      <p className="text-sm leading-6 text-[#475569]">{lesson.result.summary}</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[24px] bg-[#f8fafc] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            XP Total
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#7c3aed]">
            {progress.xpTotal}
          </p>
        </div>

        <div className="rounded-[24px] bg-[#f8fafc] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            Streak
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#f97316]">
            {progress.streakDays} days
          </p>
        </div>
      </div>

      <div className="rounded-[24px] bg-[#f8fafc] px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
          Lesson
        </p>
        <p className="mt-2 text-sm font-semibold text-[#334155]">
          {lesson.title}
        </p>
      </div>

      <div className="rounded-[24px] border border-[#e2e8f0] bg-white px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
          {lesson.result.outputLabel}
        </p>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#334155]">
          {answer}
        </p>
      </div>

      <button
        type="button"
        onClick={handleContinueNextLesson}
        className="block w-full rounded-[20px] bg-[#22c55e] px-4 py-4 text-center text-sm font-bold text-white shadow-[0_14px_30px_rgba(34,197,94,0.26)] transition hover:bg-[#16a34a]"
      >
        Continue
      </button>

      <button
        type="button"
        onClick={handleBackHome}
        className="block w-full rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-4 text-center text-sm font-bold text-[#475569] transition hover:bg-[#f8fafc]"
      >
        Back Home
      </button>
    </div>
  );
}
