"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/shell/AppShell";
import BottomTabBar from "@/components/navigation/BottomTabBar";
import ScreenHeader from "@/components/navigation/ScreenHeader";
import TopStatsBar from "@/components/topbar/TopStatsBar";
import ActionButton from "@/components/ui/ActionButton";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  deriveTopStats,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  parseLocalProgressSnapshot,
  replayCourse,
  resetAllProgress,
  setSubscriptionPlan,
  subscribeToLocalProgress,
  type SubscriptionPlan,
} from "@/lib/localProgress";
import {
  getLocalOnboardingSnapshot,
  getServerLocalOnboardingSnapshot,
  parseLocalOnboardingSnapshot,
  resetOnboardingForTesting,
  subscribeToLocalOnboarding,
} from "@/lib/localOnboarding";
import {
  getLocalPreferencesSnapshot,
  getServerLocalPreferencesSnapshot,
  parseLocalPreferencesSnapshot,
  subscribeToLocalPreferences,
  updateLocalPreferences,
} from "@/lib/localPreferences";
import {
  addFeedbackEntry,
  formatFeedbackEntriesForExport,
  getLocalFeedbackSnapshot,
  getServerLocalFeedbackSnapshot,
  parseLocalFeedbackSnapshot,
  subscribeToLocalFeedback,
} from "@/lib/localFeedback";

function ToggleRow({
  title,
  description,
  enabled,
  onToggle,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] bg-[#f8fafc] px-4 py-4">
      <div>
        <p className="text-sm font-bold text-[#334155]">{title}</p>
        <p className="mt-1 text-sm leading-6 text-[#64748b]">{description}</p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`flex h-8 w-14 items-center rounded-full p-1 transition ${
          enabled ? "bg-[#7c3aed]" : "bg-[#cbd5e1]"
        }`}
      >
        <span
          className={`h-6 w-6 rounded-full bg-white shadow-sm transition ${
            enabled ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

const feedbackRatings = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
] as const;

const testingGuideSteps = [
  {
    step: "1",
    title: "Choose a course",
    body: "Pick AI Editing, Vibe Coding, or AI Avatar from the Home top bar.",
  },
  {
    step: "2",
    title: "Start a lesson",
    body: "Open the current lesson node and read the short lesson intro before you begin.",
  },
  {
    step: "3",
    title: "Use AI Coach",
    body: "Try Hint, Example, or Check at least once so you can judge how guided the flow feels.",
  },
  {
    step: "4",
    title: "Finish one lesson",
    body: "Complete the guided steps and notice how progress, XP, and energy update.",
  },
  {
    step: "5",
    title: "Review key tabs and leave feedback",
    body: "Check Progress, Profile, and Super, then return here and save a feedback note.",
  },
] as const;

export default function SettingsScreen() {
  const router = useRouter();
  const [confirmAction, setConfirmAction] = useState<
    null | "replay-course" | "reset-onboarding" | "clear-progress"
  >(null);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [mostUseful, setMostUseful] = useState("");
  const [confusing, setConfusing] = useState("");
  const [bugNote, setBugNote] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [feedbackCourseFilter, setFeedbackCourseFilter] = useState("all");
  const [feedbackRatingFilter, setFeedbackRatingFilter] = useState("all");
  const progressSnapshot = useSyncExternalStore(
    subscribeToLocalProgress,
    getLocalProgressSnapshot,
    getServerLocalProgressSnapshot
  );
  const onboardingSnapshot = useSyncExternalStore(
    subscribeToLocalOnboarding,
    getLocalOnboardingSnapshot,
    getServerLocalOnboardingSnapshot
  );
  const preferencesSnapshot = useSyncExternalStore(
    subscribeToLocalPreferences,
    getLocalPreferencesSnapshot,
    getServerLocalPreferencesSnapshot
  );
  const feedbackSnapshot = useSyncExternalStore(
    subscribeToLocalFeedback,
    getLocalFeedbackSnapshot,
    getServerLocalFeedbackSnapshot
  );
  const progress = useMemo(
    () => parseLocalProgressSnapshot(progressSnapshot),
    [progressSnapshot]
  );
  const onboarding = useMemo(
    () => parseLocalOnboardingSnapshot(onboardingSnapshot),
    [onboardingSnapshot]
  );
  const preferences = useMemo(
    () => parseLocalPreferencesSnapshot(preferencesSnapshot),
    [preferencesSnapshot]
  );
  const feedbackEntries = useMemo(
    () => parseLocalFeedbackSnapshot(feedbackSnapshot),
    [feedbackSnapshot]
  );
  const topStats = useMemo(() => deriveTopStats(progress), [progress]);
  const feedbackCourseOptions = useMemo(
    () => ["all", ...new Set(feedbackEntries.map((entry) => entry.context.selectedCourse))],
    [feedbackEntries]
  );
  const filteredFeedbackEntries = useMemo(
    () =>
      feedbackEntries.filter((entry) => {
        const matchesCourse =
          feedbackCourseFilter === "all" ||
          entry.context.selectedCourse === feedbackCourseFilter;
        const matchesRating =
          feedbackRatingFilter === "all" ||
          String(entry.rating) === feedbackRatingFilter;

        return matchesCourse && matchesRating;
      }),
    [feedbackCourseFilter, feedbackEntries, feedbackRatingFilter]
  );

  function handleConfirmAction() {
    if (confirmAction === "replay-course") {
      const nextProgress = replayCourse(progress.selectedCourseId);
      setConfirmAction(null);
      const nextLessonId =
        nextProgress.courseProgressById[progress.selectedCourseId].currentLessonId;

      if (nextLessonId) {
        router.push(`/lesson/${nextLessonId}`);
        return;
      }

      router.push("/");
      return;
    }

    if (confirmAction === "reset-onboarding") {
      resetOnboardingForTesting();
      setConfirmAction(null);
      router.push("/");
      return;
    }

    if (confirmAction === "clear-progress") {
      resetAllProgress();
      resetOnboardingForTesting();
      setConfirmAction(null);
      router.push("/");
    }
  }

  function handlePlanChange(plan: SubscriptionPlan) {
    setSubscriptionPlan(plan);
  }

  function resetFeedbackForm() {
    setRating(null);
    setMostUseful("");
    setConfusing("");
    setBugNote("");
  }

  function handleSubmitFeedback() {
    if (!rating) {
      setFeedbackMessage("Choose an overall rating before you submit feedback.");
      return;
    }

    addFeedbackEntry({
      rating,
      mostUseful: mostUseful.trim(),
      confusing: confusing.trim(),
      bugNote: bugNote.trim(),
      context: {
        selectedCourse: topStats.selectedCourse,
        xpTotal: progress.xpTotal,
        streakDays: progress.streakDays,
        energyCurrent: progress.energyCurrent,
        energyMax: topStats.energyMax,
        plan: progress.subscriptionPlan,
      },
    });

    resetFeedbackForm();
    setFeedbackMessage("Feedback saved locally for this testing device.");
  }

  async function copyText(text: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFeedbackMessage(successMessage);
    } catch {
      setFeedbackMessage("Copy failed. Try again in a secure browser tab.");
    }
  }

  function handleCopyAllFeedback() {
    if (feedbackEntries.length === 0) {
      setFeedbackMessage("No saved feedback to copy yet.");
      return;
    }

    void copyText(
      formatFeedbackEntriesForExport(feedbackEntries),
      "All feedback copied to your clipboard."
    );
  }

  function handleCopyEntry(entryId: string) {
    const entry = feedbackEntries.find((candidate) => candidate.id === entryId);

    if (!entry) {
      setFeedbackMessage("That feedback entry could not be found.");
      return;
    }

    void copyText(
      formatFeedbackEntriesForExport([entry]),
      "Feedback entry copied to your clipboard."
    );
  }

  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-6">
      <AppShell
        topBar={<TopStatsBar stats={topStats} />}
        bottomBar={<BottomTabBar activeTab="profile" />}
      >
        <ScreenHeader
          title="Settings"
          subtitle="Preferences & Testing"
          backHref="/profile"
          backLabel="Profile"
        />

        <div className="space-y-4 px-4 pt-4 pb-6">
          <div className="app-card p-4">
            <SectionHeading eyebrow="App Preferences" title="Basic controls" />
            <div className="mt-4 space-y-3">
              <ToggleRow
                title="Sound effects"
                description="Use a local mock toggle for taps, wins, and small lesson moments."
                enabled={preferences.soundEffectsEnabled}
                onToggle={() =>
                  updateLocalPreferences({
                    soundEffectsEnabled: !preferences.soundEffectsEnabled,
                  })
                }
              />
              <ToggleRow
                title="Daily reminder"
                description="Keep a local reminder preference for future reminder testing."
                enabled={preferences.dailyReminderEnabled}
                onToggle={() =>
                  updateLocalPreferences({
                    dailyReminderEnabled: !preferences.dailyReminderEnabled,
                  })
                }
              />

              <div className="app-card-soft px-4 py-4">
                <p className="text-sm font-bold text-[#334155]">Appearance</p>
                <p className="mt-1 text-sm leading-6 text-[#64748b]">
                  A simple placeholder for theme testing.
                </p>
                <div className="mt-3 flex gap-2">
                  {(["light", "system"] as const).map((theme) => (
                    <button
                      key={theme}
                      type="button"
                      onClick={() =>
                        updateLocalPreferences({ themePreference: theme })
                      }
                      className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] ${
                        preferences.themePreference === theme
                          ? "bg-[#7c3aed] text-white"
                          : "bg-white text-[#64748b]"
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Learning Controls"
              title="Replay and reset"
            />
            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={() => setConfirmAction("replay-course")}
                className="app-card-soft w-full px-4 py-4 text-left transition hover:bg-[var(--app-surface-strong)]"
              >
                <p className="text-sm font-bold text-[#334155]">
                  Replay Course
                </p>
                <p className="mt-1 text-sm leading-6 text-[#64748b]">
                  Reset only {topStats.selectedCourse} progress and saved outputs.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setConfirmAction("reset-onboarding")}
                className="app-card-soft w-full px-4 py-4 text-left transition hover:bg-[var(--app-surface-strong)]"
              >
                <p className="text-sm font-bold text-[#334155]">Reset Onboarding</p>
                <p className="mt-1 text-sm leading-6 text-[#64748b]">
                  Show the first-time onboarding flow again on the next visit.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setConfirmAction("clear-progress")}
                className="w-full rounded-[22px] border border-[#fed7aa] bg-[#fff7ed] px-4 py-4 text-left transition hover:bg-[#ffedd5]"
              >
                <p className="text-sm font-bold text-[#9a3412]">Clear All Progress</p>
                <p className="mt-1 text-sm leading-6 text-[#c2410c]">
                  Reset all course progress, XP, streak, and energy back to the default local state.
                </p>
              </button>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading eyebrow="Testing Utilities" title="Local test tools" />
            <div className="mt-4 space-y-3">
              <div className="app-card-soft px-4 py-4">
                <p className="text-sm font-bold text-[#334155]">Subscription plan</p>
                <p className="mt-1 text-sm leading-6 text-[#64748b]">
                  Switch the local mock plan to test free and Super limits.
                </p>
                <div className="mt-3 flex gap-2">
                  {(["free", "super"] as const).map((plan) => (
                    <button
                      key={plan}
                      type="button"
                      onClick={() => handlePlanChange(plan)}
                      className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] ${
                        progress.subscriptionPlan === plan
                          ? "bg-[#7c3aed] text-white"
                          : "bg-white text-[#64748b]"
                      }`}
                    >
                      {plan}
                    </button>
                  ))}
                </div>
              </div>

              <div className="app-card-soft px-4 py-4">
                <p className="text-sm font-bold text-[#334155]">Local state summary</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Selected course
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {topStats.selectedCourse}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Total XP
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">{progress.xpTotal}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Streak
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {progress.streakDays} days
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Energy
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {progress.energyCurrent}/{topStats.energyMax}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Onboarding
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {onboarding.completed ? "Completed" : "Not completed"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Testing Guide"
              title="Run a quick alpha session"
              description="Use this lightweight tester flow to keep small feedback sessions consistent."
            />

            <div className="mt-4 space-y-3">
              {testingGuideSteps.map((item) => (
                <div
                  key={item.step}
                  className="app-card-soft flex gap-3 px-4 py-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ede9fe] text-sm font-extrabold text-[#6d28d9]">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#334155]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#64748b]">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-4">
            <SectionHeading
              eyebrow="Alpha Feedback"
              title="Capture tester notes"
              description="Save quick structured feedback on this device so you can review it after a test session."
            />

            <div className="mt-4 space-y-3">
              <div className="app-card-soft px-4 py-4">
                <p className="text-sm font-bold text-[#334155]">
                  Overall rating
                </p>
                <p className="mt-1 text-sm leading-6 text-[#64748b]">
                  How useful did this session feel overall?
                </p>
                <div className="mt-3 flex gap-2">
                  {feedbackRatings.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setRating(option.value)}
                      className={`h-10 w-10 rounded-full text-sm font-extrabold transition ${
                        rating === option.value
                          ? "bg-[#7c3aed] text-white shadow-[0_10px_20px_rgba(124,58,237,0.22)]"
                          : "bg-white text-[#64748b]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="app-card-soft px-4 py-4">
                <label className="block">
                  <span className="text-sm font-bold text-[#334155]">
                    What felt most useful?
                  </span>
                  <textarea
                    value={mostUseful}
                    onChange={(event) => setMostUseful(event.target.value)}
                    rows={3}
                    placeholder="What worked well for this tester?"
                    className="mt-3 w-full resize-none rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-3 text-sm leading-6 text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b5cf6]"
                  />
                </label>
              </div>

              <div className="app-card-soft px-4 py-4">
                <label className="block">
                  <span className="text-sm font-bold text-[#334155]">
                    What felt confusing?
                  </span>
                  <textarea
                    value={confusing}
                    onChange={(event) => setConfusing(event.target.value)}
                    rows={3}
                    placeholder="What was unclear, surprising, or hard to follow?"
                    className="mt-3 w-full resize-none rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-3 text-sm leading-6 text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b5cf6]"
                  />
                </label>
              </div>

              <div className="app-card-soft px-4 py-4">
                <label className="block">
                  <span className="text-sm font-bold text-[#334155]">
                    Bug or friction note
                  </span>
                  <textarea
                    value={bugNote}
                    onChange={(event) => setBugNote(event.target.value)}
                    rows={3}
                    placeholder="Anything broken, awkward, or slow?"
                    className="mt-3 w-full resize-none rounded-[20px] border border-[#dbe2f0] bg-white px-4 py-3 text-sm leading-6 text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b5cf6]"
                  />
                </label>
              </div>

              <div className="app-card-soft px-4 py-4">
                <p className="text-sm font-bold text-[#334155]">
                  Auto-captured test context
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Course
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {topStats.selectedCourse}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Plan
                    </p>
                    <p className="mt-1 font-bold capitalize text-[#334155]">
                      {progress.subscriptionPlan}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      XP
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {progress.xpTotal}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Streak
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {progress.streakDays} days
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Energy
                    </p>
                    <p className="mt-1 font-bold text-[#334155]">
                      {progress.energyCurrent}/{topStats.energyMax}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <ActionButton
                  type="button"
                  onClick={handleSubmitFeedback}
                  tone="primary"
                  block
                  className="flex-1"
                >
                  Save Feedback
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={handleCopyAllFeedback}
                  tone="secondary"
                  block
                  className="flex-1"
                >
                  Copy All Feedback
                </ActionButton>
              </div>

              {feedbackMessage ? (
                <div className="rounded-[20px] bg-[#f5f3ff] px-4 py-3 text-sm leading-6 text-[#5b21b6]">
                  {feedbackMessage}
                </div>
              ) : null}

              <div className="app-card-soft px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-bold text-[#334155]">
                    Feedback review
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                    {feedbackEntries.length} entries
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Filter by course
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {feedbackCourseOptions.map((course) => (
                        <button
                          key={course}
                          type="button"
                          onClick={() => setFeedbackCourseFilter(course)}
                          className={`rounded-full px-3 py-2 text-xs font-bold ${
                            feedbackCourseFilter === course
                              ? "bg-[#7c3aed] text-white"
                              : "bg-white text-[#64748b]"
                          }`}
                        >
                          {course === "all" ? "All courses" : course}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                      Filter by rating
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setFeedbackRatingFilter("all")}
                        className={`rounded-full px-3 py-2 text-xs font-bold ${
                          feedbackRatingFilter === "all"
                            ? "bg-[#7c3aed] text-white"
                            : "bg-white text-[#64748b]"
                        }`}
                      >
                        All ratings
                      </button>
                      {feedbackRatings.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFeedbackRatingFilter(String(option.value))}
                          className={`rounded-full px-3 py-2 text-xs font-bold ${
                            feedbackRatingFilter === String(option.value)
                              ? "bg-[#7c3aed] text-white"
                              : "bg-white text-[#64748b]"
                          }`}
                        >
                          {option.value}/5
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {feedbackEntries.length === 0 ? (
                  <p className="mt-3 text-sm leading-6 text-[#64748b]">
                    No saved tester feedback yet. Submit one entry to start building a local alpha log.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {filteredFeedbackEntries.length === 0 ? (
                      <div className="rounded-[20px] border border-white/90 bg-white px-4 py-4 text-sm leading-6 text-[#64748b]">
                        No feedback matches the current filters.
                      </div>
                    ) : null}

                    {filteredFeedbackEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-[20px] border border-white/90 bg-white px-4 py-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold text-[#334155]">
                              {new Date(entry.createdAt).toLocaleString()}
                            </p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                              {entry.rating}/5 rating
                            </p>
                          </div>
                          <ActionButton
                            type="button"
                            onClick={() => handleCopyEntry(entry.id)}
                            tone="secondary"
                            className="px-3 py-2 text-xs"
                          >
                            Copy
                          </ActionButton>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="app-pill app-pill-accent">
                            {entry.context.selectedCourse}
                          </span>
                          <span className="app-pill app-pill-neutral">
                            {entry.context.plan}
                          </span>
                          <span className="app-pill app-pill-neutral">
                            XP {entry.context.xpTotal}
                          </span>
                          <span className="app-pill app-pill-neutral">
                            Streak {entry.context.streakDays}
                          </span>
                          <span className="app-pill app-pill-neutral">
                            Energy {entry.context.energyCurrent}/{entry.context.energyMax}
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 rounded-[18px] bg-[#f8fafc] px-4 py-4 text-sm">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                              Most useful
                            </p>
                            <p className="mt-1 leading-6 text-[#475569]">
                              {entry.mostUseful || "-"}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                              Most confusing
                            </p>
                            <p className="mt-1 leading-6 text-[#475569]">
                              {entry.confusing || "-"}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                              Bug or friction
                            </p>
                            <p className="mt-1 leading-6 text-[#475569]">
                              {entry.bugNote || "-"}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {confirmAction ? (
            <div className="app-card rounded-[26px] border-[#fde68a] bg-[#fff7ed] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c]">
                Confirm action
              </p>
              <p className="mt-2 text-sm leading-6 text-[#9a3412]">
                {confirmAction === "replay-course"
                  ? `Replay ${topStats.selectedCourse}? This resets only the current course progress and saved outputs.`
                  : confirmAction === "reset-onboarding"
                  ? "Reset Onboarding? The intro flow will show again on the next visit."
                  : "Clear All Progress? This resets all course progress, XP, streak, and energy."}
              </p>
              <div className="mt-4 flex gap-3">
                <ActionButton
                  type="button"
                  onClick={handleConfirmAction}
                  tone="primary"
                  block
                  className="flex-1"
                >
                  Confirm
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={() => setConfirmAction(null)}
                  tone="secondary"
                  block
                  className="flex-1"
                >
                  Cancel
                </ActionButton>
              </div>
            </div>
          ) : null}

          <Link
            href="/profile"
            className="app-secondary-button block px-4 py-4 text-center text-sm text-[var(--app-text)]"
          >
            Back to Profile
          </Link>
        </div>
      </AppShell>
    </main>
  );
}
