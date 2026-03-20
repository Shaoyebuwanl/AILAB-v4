"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import ActionButton from "@/components/ui/ActionButton";
import type { CoachResponse } from "@/lib/coach";
import { requestCoachResponse } from "@/lib/coachClient";
import type { LessonCoachAction, LessonMock } from "@/lib/mockLessonData";
import LessonIntroCard from "@/components/lesson/LessonIntroCard";
import {
  completeAndAdvance,
  consumeCoachAction,
  deriveLessonEntryState,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  subscribeToLocalProgress,
} from "@/lib/localProgress";

type LessonTaskCardProps = {
  lesson: LessonMock;
};

export default function LessonTaskCard({ lesson }: LessonTaskCardProps) {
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
  const lessonEntryState = useMemo(
    () => deriveLessonEntryState(progress, lesson.id),
    [lesson.id, progress]
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState(() => lesson.steps.map(() => ""));
  const [coachResponse, setCoachResponse] = useState<CoachResponse | null>(null);
  const [isCoachLoading, setIsCoachLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const currentStep = lesson.steps[stepIndex];
  const totalSteps = lesson.steps.length;
  const progressPercent = ((stepIndex + 1) / totalSteps) * 100;
  const singleChoiceFeedback =
    currentStep.interactionType === "single_choice" && answers[stepIndex]
      ? currentStep.choiceFeedback?.[answers[stepIndex]]
      : null;
  const isCorrectSingleChoice =
    currentStep.interactionType === "single_choice" &&
    answers[stepIndex] === currentStep.correctChoiceId;
  const isLowEnergy =
    !lessonEntryState.blockedByEnergy &&
    lessonEntryState.needsEnergy &&
    lessonEntryState.energyCurrent <= 5;

  function handleAnswerChange(nextValue: string) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((answer, index) =>
        index === stepIndex ? nextValue : answer
      )
    );
  }

  function getStepAnswerSummary(index: number) {
    const step = lesson.steps[index];
    const answer = answers[index].trim();

    if (step.interactionType === "review_card") {
      return "Reviewed";
    }

    if (step.interactionType === "single_choice") {
      return (
        step.choiceOptions?.find((option) => option.id === answer)?.label ??
        answer
      );
    }

    if (step.interactionType === "guided_fill" && step.guidedFillPrefix) {
      const suffix = step.guidedFillSuffix ?? "";

      return `${step.guidedFillPrefix} ${answer}${suffix}`.trim();
    }

    return answer;
  }

  function getStructuredLessonOutput() {
    if (lesson.id !== "vc1") {
      return undefined;
    }

    const chosenIdeaId = answers[1]?.trim();
    const chosenIdeaTitle =
      lesson.steps[1]?.choiceOptions?.find((option) => option.id === chosenIdeaId)
        ?.label ?? "";
    const userGoalSuffix = answers[2]?.trim();

    if (!chosenIdeaId || !chosenIdeaTitle || !userGoalSuffix) {
      return undefined;
    }

    return {
      unitState: {
        unitId: lesson.unitId,
        chosenIdeaId,
        chosenIdeaTitle,
        userGoalSentence: `My tiny app helps users ${userGoalSuffix}.`,
      },
    };
  }

  async function handleCoachAction(action: LessonCoachAction) {
    const usageResult = consumeCoachAction();

    if (!usageResult.allowed) {
      setCoachResponse({
        message: usageResult.coachUsage.supportMessage,
        nextAction: "try_again_later",
        mode: "mock",
      });
      return;
    }

    setIsCoachLoading(true);

    try {
      const response = await requestCoachResponse({
        lessonId: lesson.id,
        stepIndex,
        action,
        answer: answers[stepIndex] ?? "",
      });

      setCoachResponse(response);
    } catch {
      setCoachResponse({
        message: "AI Coach could not respond right now. Try again in a moment.",
        nextAction: "try_again_later",
        mode: "mock",
      });
    } finally {
      setIsCoachLoading(false);
    }
  }

  function handleContinue() {
    if (
      currentStep.interactionType !== "review_card" &&
      !answers[stepIndex].trim()
    ) {
      setCoachResponse({
        message: `Write a short answer for "${currentStep.shortTitle}" to continue.`,
        nextAction: "revise_answer",
        mode: "mock",
      });
      return;
    }

    if (stepIndex < totalSteps - 1) {
      setStepIndex(stepIndex + 1);
      setCoachResponse(null);
      return;
    }

    const answerSummary = lesson.steps
      .map((step, index) => `${step.shortTitle}: ${getStepAnswerSummary(index)}`)
      .join("\n\n");
    const completion = completeAndAdvance(
      lesson.courseId,
      lesson.id,
      answerSummary,
      getStructuredLessonOutput()
    );

    if (completion.nextLessonId) {
      router.push(`/lesson/${completion.nextLessonId}`);
      return;
    }

    router.push(`/course-complete/${lesson.courseId}`);
  }

  if (!hasStarted) {
    return (
      <LessonIntroCard
        lesson={lesson}
        lessonEntryState={lessonEntryState}
        onStart={() => setHasStarted(true)}
      />
    );
  }

  return (
    <div className="app-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="app-pill app-pill-accent">
            Step {stepIndex + 1}/{totalSteps}
          </div>
          {lessonEntryState.isReviewMode ? (
            <div className="app-pill app-pill-success">
              Review
            </div>
          ) : null}
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94a3b8]">
          {lessonEntryState.isReviewMode ? "Review session" : "Current lesson"}
        </p>
      </div>

      <div className="mt-4 h-2 rounded-full bg-[#eef2f7]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#8b5cf6] transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="app-card-soft px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            Energy today
          </p>
          <p className="mt-2 text-sm font-bold text-[#334155]">
            {lessonEntryState.energyCurrent}/{lessonEntryState.energyMax} left
          </p>
        </div>
        <div className="app-card-soft px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            AI Coach
          </p>
          <p className="mt-2 text-sm font-bold text-[#334155]">
            {lessonEntryState.coachUsage.limitLabel}
          </p>
        </div>
      </div>

      {isLowEnergy ? (
        <div className="mt-4 rounded-[22px] bg-[#fff7ed] px-4 py-3 text-sm leading-6 text-[#9a3412]">
          You have enough free energy for one more new lesson today.
        </div>
      ) : null}

      <h2 className="mt-5 text-[28px] font-extrabold leading-tight text-[#0f172a]">
        {currentStep.shortTitle}
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#475569]">
        {currentStep.instruction}
      </p>

      {currentStep.interactionType === "review_card" ? (
        <div className="mt-5 rounded-[24px] border border-[#ddd6fe] bg-[linear-gradient(180deg,#faf5ff_0%,#ffffff_100%)] px-5 py-5 shadow-[0_12px_24px_rgba(124,58,237,0.08)]">
          <p className="app-pill app-pill-accent">Quick idea</p>
          <h3 className="mt-4 text-lg font-extrabold text-[#0f172a]">
            A good first AI project is small, clear, useful, and easy to describe in one sentence.
          </h3>
          <p className="mt-3 text-sm leading-6 text-[#64748b]">
            Start with one tiny tool you could explain fast. Small ideas are easier to prompt, build, and finish.
          </p>
        </div>
      ) : currentStep.interactionType === "single_choice" ? (
        <div className="mt-5">
          <div className="grid gap-3">
            {currentStep.choiceOptions?.map((option) => {
              const isSelected = answers[stepIndex] === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleAnswerChange(option.id)}
                  className={`rounded-[22px] border px-4 py-4 text-left transition ${
                    isSelected
                      ? "border-[#8b5cf6] bg-[#f5f3ff] shadow-[0_10px_22px_rgba(139,92,246,0.14)]"
                      : "border-[#e2e8f0] bg-white hover:border-[#c4b5fd] hover:bg-[#faf5ff]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                        isSelected
                          ? "bg-[#8b5cf6] text-white"
                          : "bg-[#f8fafc] text-[#64748b]"
                      }`}
                    >
                      {option.id}
                    </div>
                    <p className="text-sm font-semibold leading-6 text-[#0f172a]">
                      {option.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {singleChoiceFeedback ? (
            <div
              className={`mt-4 rounded-[20px] border px-4 py-3 text-sm leading-6 ${
                isCorrectSingleChoice
                  ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]"
                  : "border-[#fed7aa] bg-[#fff7ed] text-[#9a3412]"
              }`}
            >
              {singleChoiceFeedback}
            </div>
          ) : null}
        </div>
      ) : currentStep.interactionType === "guided_fill" &&
        currentStep.guidedFillPrefix ? (
        <div className="mt-5 rounded-[24px] border border-[#ddd6fe] bg-[linear-gradient(180deg,#faf5ff_0%,#ffffff_100%)] px-4 py-4 shadow-[0_12px_24px_rgba(124,58,237,0.08)]">
          <p className="app-pill app-pill-accent">Sentence builder</p>
          <div className="mt-4 text-sm font-semibold leading-7 text-[#0f172a]">
            <span>{currentStep.guidedFillPrefix}</span>
            <input
              value={answers[stepIndex]}
              onChange={(event) => handleAnswerChange(event.target.value)}
              placeholder={currentStep.placeholder}
              className="mx-2 inline-block w-full max-w-[240px] rounded-[16px] border border-[#c4b5fd] bg-white px-3 py-2 align-middle text-sm font-medium text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#ede9fe]"
            />
            <span>{currentStep.guidedFillSuffix}</span>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#64748b]">
            Keep it short: one user action and one result.
          </p>
        </div>
      ) : (
        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-semibold text-[#334155]">
            {currentStep.inputLabel}
          </span>
          <textarea
            value={answers[stepIndex]}
            onChange={(event) => handleAnswerChange(event.target.value)}
            rows={6}
            placeholder={currentStep.placeholder}
            className="w-full resize-none rounded-[24px] border border-[#dbe2f0] bg-[#f8fafc] px-4 py-4 text-sm leading-6 text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b5cf6] focus:bg-white"
          />
        </label>
      )}

      <div className="app-card-soft mt-5 p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#334155]">AI Coach</h3>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94a3b8]">
            {lessonEntryState.coachUsage.limitLabel}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {lesson.coachActions.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => handleCoachAction(action)}
              disabled={lessonEntryState.coachUsage.exhausted || isCoachLoading}
              className={`rounded-[18px] border px-3 py-2 text-xs font-bold transition ${
                lessonEntryState.coachUsage.exhausted || isCoachLoading
                  ? "cursor-not-allowed border-[#e2e8f0] bg-[#f1f5f9] text-[#94a3b8]"
                  : "border-[var(--app-border)] bg-white text-[var(--app-text)] hover:border-[#c4b5fd] hover:text-[#6d28d9]"
              }`}
            >
              {action[0].toUpperCase() + action.slice(1)}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-[18px] bg-white px-4 py-3 text-sm leading-6 text-[#475569]">
          {lessonEntryState.coachUsage.exhausted
            ? lessonEntryState.coachUsage.supportMessage
            : isCoachLoading
            ? "AI Coach is thinking..."
            : coachResponse?.message || currentStep.coach.hint}
        </div>

        {lessonEntryState.coachUsage.exhausted ? (
          <Link
            href="/super"
            className="app-soft-button mt-3 block rounded-[18px] px-4 py-3 text-center text-sm"
          >
            Unlock More Coach Support
          </Link>
        ) : null}
      </div>

      <ActionButton
        type="button"
        onClick={handleContinue}
        tone="primary"
        block
        className="mt-5"
      >
        Continue
      </ActionButton>
    </div>
  );
}
