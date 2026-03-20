import type { SubscriptionPlan } from "@/lib/localProgress";

const STORAGE_KEY = "ailab-feedback-v1";
const STORAGE_EVENT = "ailab-feedback-change";

export type FeedbackEntry = {
  id: string;
  createdAt: number;
  rating: 1 | 2 | 3 | 4 | 5;
  mostUseful: string;
  confusing: string;
  bugNote: string;
  context: {
    selectedCourse: string;
    xpTotal: number;
    streakDays: number;
    energyCurrent: number;
    energyMax: number;
    plan: SubscriptionPlan;
  };
};

type LegacyFeedbackEntry = Partial<FeedbackEntry> & {
  context?: Partial<FeedbackEntry["context"]>;
};

const INITIAL_FEEDBACK_SNAPSHOT = "[]";

function normalizeFeedbackEntry(
  entry: LegacyFeedbackEntry | null | undefined
): FeedbackEntry | null {
  if (!entry || typeof entry !== "object") {
    return null;
  }

  const rating =
    typeof entry.rating === "number" &&
    entry.rating >= 1 &&
    entry.rating <= 5
      ? (entry.rating as FeedbackEntry["rating"])
      : null;

  if (!rating) {
    return null;
  }

  return {
    id:
      typeof entry.id === "string" && entry.id.trim()
        ? entry.id
        : `feedback-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt:
      typeof entry.createdAt === "number" ? entry.createdAt : Date.now(),
    rating,
    mostUseful:
      typeof entry.mostUseful === "string" ? entry.mostUseful.trim() : "",
    confusing:
      typeof entry.confusing === "string" ? entry.confusing.trim() : "",
    bugNote: typeof entry.bugNote === "string" ? entry.bugNote.trim() : "",
    context: {
      selectedCourse:
        typeof entry.context?.selectedCourse === "string"
          ? entry.context.selectedCourse
          : "Unknown course",
      xpTotal:
        typeof entry.context?.xpTotal === "number" ? entry.context.xpTotal : 0,
      streakDays:
        typeof entry.context?.streakDays === "number"
          ? entry.context.streakDays
          : 0,
      energyCurrent:
        typeof entry.context?.energyCurrent === "number"
          ? entry.context.energyCurrent
          : 0,
      energyMax:
        typeof entry.context?.energyMax === "number"
          ? entry.context.energyMax
          : 0,
      plan: entry.context?.plan === "super" ? "super" : "free",
    },
  };
}

export function getLocalFeedbackSnapshot() {
  if (typeof window === "undefined") {
    return INITIAL_FEEDBACK_SNAPSHOT;
  }

  return window.localStorage.getItem(STORAGE_KEY) ?? INITIAL_FEEDBACK_SNAPSHOT;
}

export function getServerLocalFeedbackSnapshot() {
  return INITIAL_FEEDBACK_SNAPSHOT;
}

export function parseLocalFeedbackSnapshot(snapshot: string) {
  try {
    const parsed = JSON.parse(snapshot) as LegacyFeedbackEntry[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((entry) => normalizeFeedbackEntry(entry))
      .filter((entry): entry is FeedbackEntry => entry !== null)
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function loadLocalFeedback() {
  return parseLocalFeedbackSnapshot(getLocalFeedbackSnapshot());
}

export function saveLocalFeedback(entries: FeedbackEntry[]) {
  if (typeof window === "undefined") {
    return entries;
  }

  const normalized = entries
    .map((entry) => normalizeFeedbackEntry(entry))
    .filter((entry): entry is FeedbackEntry => entry !== null)
    .sort((a, b) => b.createdAt - a.createdAt);

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event(STORAGE_EVENT));
  return normalized;
}

export function subscribeToLocalFeedback(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleChange = () => {
    onStoreChange();
  };

  window.addEventListener("storage", handleChange);
  window.addEventListener(STORAGE_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(STORAGE_EVENT, handleChange);
  };
}

export function addFeedbackEntry(
  entry: Omit<FeedbackEntry, "id" | "createdAt">
) {
  const current = loadLocalFeedback();

  return saveLocalFeedback([
    {
      ...entry,
      id: `feedback-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(),
    },
    ...current,
  ]);
}

export function formatFeedbackEntriesForExport(entries: FeedbackEntry[]) {
  return entries
    .map((entry, index) => {
      const createdAt = new Date(entry.createdAt).toLocaleString();

      return [
        `Feedback ${index + 1}`,
        `Created: ${createdAt}`,
        `Rating: ${entry.rating}/5`,
        `Course: ${entry.context.selectedCourse}`,
        `Plan: ${entry.context.plan}`,
        `XP: ${entry.context.xpTotal}`,
        `Streak: ${entry.context.streakDays}`,
        `Energy: ${entry.context.energyCurrent}/${entry.context.energyMax}`,
        `Most useful: ${entry.mostUseful || "-"}`,
        `Most confusing: ${entry.confusing || "-"}`,
        `Bug or friction: ${entry.bugNote || "-"}`,
      ].join("\n");
    })
    .join("\n\n---\n\n");
}
