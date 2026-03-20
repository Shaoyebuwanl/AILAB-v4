"use client";

import ActionButton from "@/components/ui/ActionButton";
import type { LessonMock } from "@/lib/mockLessonData";
import type { LessonEntryState } from "@/lib/localProgress";

type LessonIntroCardProps = {
  lesson: LessonMock;
  lessonEntryState: LessonEntryState;
  onStart: () => void;
};

export default function LessonIntroCard({
  lesson,
  lessonEntryState,
  onStart,
}: LessonIntroCardProps) {
  const startLabel = lessonEntryState.isReviewMode ? "Review" : "Start";

  return (
    <div className="app-card p-5">
      <div
        className={`app-pill ${
          lessonEntryState.isReviewMode
            ? "app-pill-success"
            : "app-pill-accent"
        }`}
      >
        {lessonEntryState.isReviewMode ? "Review" : "Start"}
      </div>

      <h2 className="mt-5 text-[28px] font-extrabold leading-tight text-[#0f172a]">
        {lesson.title}
      </h2>
      <p className="mt-2 text-sm font-semibold text-[#7c3aed]">
        {lesson.unitLabel}
      </p>

      <div className="app-card-soft mt-5 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
          What you&apos;ll practice
        </p>
        <p className="mt-2 text-sm leading-6 text-[#334155]">
          {lesson.goalSummary}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="app-card-soft px-4 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            Effort
          </p>
          <p className="mt-2 text-sm font-bold text-[#334155]">
            {lesson.effortLabel}
          </p>
        </div>

        <div className="app-card-soft px-4 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            Reward
          </p>
          <p className="mt-2 text-sm font-bold text-[#334155]">
            {lessonEntryState.isReviewMode ? "Review only" : `+${lesson.xpEarned} XP`}
          </p>
        </div>
      </div>

      <div className="app-card-soft mt-4 px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
            Entry status
          </p>
          <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
            {lessonEntryState.energyCurrent}/{lessonEntryState.energyMax} energy
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#475569]">
          {lessonEntryState.blockedByEnergy
            ? "You need more energy to start a new lesson right now."
            : lessonEntryState.isReviewMode
            ? "This lesson is already complete, so you can review it without spending energy or earning extra XP."
            : lessonEntryState.needsEnergy
            ? "Finishing this lesson will use energy and move your course forward."
            : "This lesson is ready to start."}
        </p>
      </div>

      {lessonEntryState.blockedByEnergy ? (
        <div className="mt-4 rounded-[24px] border border-[#fed7aa] bg-[#fff7ed] px-4 py-4">
          <p className="app-section-eyebrow text-[#ea580c]">
            Need energy
          </p>
          <p className="mt-2 text-sm leading-6 text-[#9a3412]">
            {lessonEntryState.supportMessage}
          </p>
        </div>
      ) : null}

      <div className="mt-5 flex items-center gap-3">
        <ActionButton
          type="button"
          onClick={onStart}
          disabled={lessonEntryState.blockedByEnergy}
          tone="primary"
          className="flex-1"
        >
          {lessonEntryState.blockedByEnergy ? "Need Energy" : startLabel}
        </ActionButton>

        <ActionButton
          href="/"
          tone="secondary"
          className="text-[var(--app-text)]"
        >
          Back Home
        </ActionButton>
      </div>

      {lessonEntryState.blockedByEnergy ? (
        <ActionButton
          href="/super"
          tone="soft"
          block
          className="mt-3"
        >
          See Super
        </ActionButton>
      ) : null}
    </div>
  );
}
