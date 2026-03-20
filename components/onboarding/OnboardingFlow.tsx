"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllCourses } from "@/lib/mockCourses";
import { completeOnboarding } from "@/lib/localOnboarding";

const onboardingSteps = [
  {
    eyebrow: "Welcome",
    title: "Learn practical AI skills in short, guided sessions",
    body: "AILAB turns AI learning into a playful map of tiny wins. You do one small task at a time instead of facing a big blank page.",
  },
  {
    eyebrow: "How It Works",
    title: "Short lessons, AI Coach help, and visible progress",
    body: "Each lesson is a few quick steps. Use AI Coach for hints, examples, and checks, then build XP and momentum as you move through a track.",
  },
] as const;

export default function OnboardingFlow() {
  const router = useRouter();
  const courses = useMemo(() => getAllCourses(), []);
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedCourseId, setSelectedCourseId] = useState<
    (typeof courses)[number]["id"] | null
  >(courses[0]?.id ?? null);
  const isCourseStep = stepIndex === onboardingSteps.length;

  function handleContinue() {
    if (!isCourseStep) {
      setStepIndex(stepIndex + 1);
      return;
    }

    if (!selectedCourseId) {
      return;
    }

    completeOnboarding(selectedCourseId);
    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef1f6] p-6">
      <div className="w-full max-w-[430px] rounded-[34px] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
            AILAB
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94a3b8]">
            Step {Math.min(stepIndex + 1, 3)}/3
          </p>
        </div>

        <div className="mt-4 h-2 rounded-full bg-[#eef2f7]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#8b5cf6] transition-all"
            style={{ width: `${((stepIndex + 1) / 3) * 100}%` }}
          />
        </div>

        {!isCourseStep ? (
          <>
            <div className="mt-8 rounded-[28px] bg-gradient-to-br from-[#ede9fe] via-[#f5f3ff] to-[#dbeafe] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
                {onboardingSteps[stepIndex].eyebrow}
              </p>
              <h1 className="mt-3 text-[30px] font-extrabold leading-tight text-[#0f172a]">
                {onboardingSteps[stepIndex].title}
              </h1>
              <p className="mt-4 text-sm leading-7 text-[#475569]">
                {onboardingSteps[stepIndex].body}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Lessons
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  3-step flow
                </p>
              </div>
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Coach
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  Hint • Example • Check
                </p>
              </div>
              <div className="rounded-[22px] bg-[#f8fafc] px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                  Progress
                </p>
                <p className="mt-2 text-sm font-bold text-[#334155]">
                  XP • Streak • Energy
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">
                Choose Your Track
              </p>
              <h1 className="mt-3 text-[30px] font-extrabold leading-tight text-[#0f172a]">
                Pick your first AI skill track
              </h1>
              <p className="mt-3 text-sm leading-7 text-[#475569]">
                Start with the track that feels most useful right now. You can switch courses later from the Home top bar.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {courses.map((course) => {
                const isSelected = selectedCourseId === course.id;

                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourseId(course.id)}
                    className={`w-full rounded-[24px] border px-4 py-4 text-left transition ${
                      isSelected
                        ? "border-[#c4b5fd] bg-[#f5f3ff]"
                        : "border-[#e2e8f0] bg-white hover:border-[#cbd5e1] hover:bg-[#f8fafc]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#334155]">
                          {course.title}
                        </p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                          {course.chapter.stageLabel}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                          isSelected
                            ? "bg-[#7c3aed] text-white"
                            : "bg-[#f1f5f9] text-[#94a3b8]"
                        }`}
                      >
                        {isSelected ? "Selected" : "Choose"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#475569]">
                      {course.chapter.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </>
        )}

        <button
          type="button"
          onClick={handleContinue}
          className="mt-6 w-full rounded-[20px] bg-[#7c3aed] px-4 py-4 text-sm font-bold text-white shadow-[0_14px_30px_rgba(124,58,237,0.28)] transition hover:bg-[#6d28d9]"
        >
          {isCourseStep ? "Start Learning" : "Continue"}
        </button>
      </div>
    </main>
  );
}
