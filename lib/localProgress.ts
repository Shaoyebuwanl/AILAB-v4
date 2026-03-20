import type { GameMapNode } from "@/components/home/GameMap";
import {
  getAllCourses,
  getCourseById,
  getCourseForLessonId,
  getDefaultCourseId,
  type CourseId,
} from "@/lib/mockCourses";
import { getLessonMockData } from "@/lib/mockLessonData";
import { mockProfileData } from "@/lib/mockProfileData";

const STORAGE_KEY = "ailab-local-progress-v1";
const STORAGE_EVENT = "ailab-local-progress-change";
const ENERGY_COST_PER_LESSON = 5;
const DEFAULT_XP_TOTAL = 816;
const DEFAULT_STREAK_DAYS = 9;
const FREE_ENERGY_MAX = 25;
const SUPER_ENERGY_MAX = 60;
const FREE_DAILY_COACH_LIMIT = 3;

export type SubscriptionPlan = "free" | "super";

export type CourseProjectOutput = {
  lessonId: string;
  outputText: string;
  createdAt: number;
  updatedAt: number;
};

export type UnitLessonState = {
  chosenIdeaId: string;
  chosenIdeaTitle: string;
  userGoalSentence: string;
  updatedAt: number;
};

type CourseProgress = {
  completedLessonIds: string[];
  currentLessonId: string | null;
  outputsByLessonId: Record<string, CourseProjectOutput>;
  unitStateById: Record<string, UnitLessonState>;
};

type DailyCoachUsage = {
  dateKey: string;
  usedCount: number;
};

export type LocalProgress = {
  selectedCourseId: CourseId;
  subscriptionPlan: SubscriptionPlan;
  courseProgressById: Record<CourseId, CourseProgress>;
  xpTotal: number;
  streakDays: number;
  energyCurrent: number;
  energyLastRefilledOn: string;
  dailyCoachUsage: DailyCoachUsage;
};

type StatsData = {
  selectedCourse: string;
  streakDays: number;
  xp: number;
  energyCurrent: number;
  energyMax: number;
};

type HomeScreenData = {
  stats: StatsData;
  chapter: {
    stageLabel: string;
    title: string;
  };
  entryNotice: {
    title: string;
    body: string;
  } | null;
  nodes: GameMapNode[];
};

type ProgressHeatmapDay = {
  label: string;
  level: 0 | 1 | 2 | 3;
};

type ProgressSkill = {
  label: string;
  percent: number;
};

type ProgressActivity = {
  id: string;
  title: string;
  label: string;
  xpEarned: number;
};

type ProgressCourseSummary = {
  courseId: CourseId;
  courseName: string;
  completedLessonsCount: number;
  totalLessonsCount: number;
  nextLessonLabel: string;
  outputsCount: number;
};

type ProgressScreenData = {
  stats: StatsData;
  courseName: string;
  todayXp: number;
  streakDays: number;
  xpTotal: number;
  energyCurrent: number;
  energyMax: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  nextLessonLabel: string;
  heatmapDays: ProgressHeatmapDay[];
  skillSummary: ProgressSkill[];
  recentActivity: ProgressActivity[];
  courseSummaries: ProgressCourseSummary[];
};

type ProfileBadge = {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
};

type ProfileProject = {
  id: string;
  title: string;
  lessonLabel: string;
  preview: string;
};

type ProfileScreenData = {
  stats: StatsData;
  username: string;
  joinLabel: string;
  headline: string;
  currentCourse: string;
  totalXp: number;
  streakDays: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  currentLessonLabel: string;
  badges: ProfileBadge[];
  recentProjects: ProfileProject[];
};

type GroupsScreenData = {
  stats: StatsData;
  currentCourse: string;
  streakDays: number;
  totalXp: number;
  completedLessonsCount: number;
};

export type CourseCompleteScreenData = {
  stats: StatsData;
  courseId: CourseId;
  courseTitle: string;
  completionMessage: string;
  completedLessonsCount: number;
  totalLessonsCount: number;
  currentLessonLabel: string;
  outputCount: number;
  otherCourses: Array<{
    id: CourseId;
    title: string;
    stageLabel: string;
    chapterTitle: string;
  }>;
};

type LegacyCourseProjectOutput = {
  lessonId?: string;
  outputText?: string;
  output?: string;
  preview?: string;
  createdAt?: number;
  updatedAt?: number;
};

type LegacyCourseProgress = {
  completedLessonIds?: string[];
  currentLessonId?: string | null;
  outputsByLessonId?: Partial<Record<string, LegacyCourseProjectOutput>>;
  unitStateById?: Partial<Record<string, Partial<UnitLessonState>>>;
};

type LegacyDailyCoachUsage = {
  dateKey?: string;
  usedCount?: number;
  count?: number;
};

type LegacyLocalProgress = {
  completedLessonIds?: string[];
  currentLessonId?: string | null;
  selectedCourseId?: CourseId;
  subscriptionPlan?: SubscriptionPlan;
  courseProgressById?: Partial<Record<CourseId, LegacyCourseProgress>>;
  xpTotal?: number;
  streakDays?: number;
  energyCurrent?: number;
  energyLastRefilledOn?: string;
  dailyCoachUsage?: LegacyDailyCoachUsage;
};

export type SubscriptionState = {
  plan: SubscriptionPlan;
  planLabel: string;
  isSuper: boolean;
  energyMax: number;
  coachDailyLimit: number | null;
};

export type CoachUsageState = {
  usedToday: number;
  remainingToday: number | null;
  exhausted: boolean;
  limitLabel: string;
  supportMessage: string;
};

export type LessonEntryState = {
  energyCurrent: number;
  energyMax: number;
  needsEnergy: boolean;
  isReviewMode: boolean;
  blockedByEnergy: boolean;
  coachUsage: CoachUsageState;
  supportMessage: string;
};

export type LessonAdvanceTransition = {
  progress: LocalProgress;
  courseId: CourseId;
  nextLessonId: string | null;
  completedNow: boolean;
};

export type LessonStructuredOutput = {
  unitState?: {
    unitId: string;
    chosenIdeaId: string;
    chosenIdeaTitle: string;
    userGoalSentence: string;
  };
};

function getTodayDateKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getCourseLessonIds(courseId: CourseId) {
  return getCourseById(courseId).nodes
    .filter((node) => node.type === "lesson")
    .map((node) => node.id);
}

export function getSubscriptionState(
  plan: SubscriptionPlan = "free"
): SubscriptionState {
  return {
    plan,
    planLabel: plan === "super" ? "Super" : "Free",
    isSuper: plan === "super",
    energyMax: plan === "super" ? SUPER_ENERGY_MAX : FREE_ENERGY_MAX,
    coachDailyLimit: plan === "super" ? null : FREE_DAILY_COACH_LIMIT,
  };
}

function getDefaultCourseProgress(courseId: CourseId): CourseProgress {
  const course = getCourseById(courseId);

  return {
    completedLessonIds: course.nodes
      .filter((node) => node.type === "lesson" && node.status === "completed")
      .map((node) => node.id),
    currentLessonId:
      course.nodes.find(
        (node) => node.type === "lesson" && node.status === "current"
      )?.id ?? null,
    outputsByLessonId: {},
    unitStateById: {},
  };
}

function getDefaultCourseProgressById() {
  return getAllCourses().reduce<Record<CourseId, CourseProgress>>(
    (accumulator, course) => {
      accumulator[course.id] = getDefaultCourseProgress(course.id);
      return accumulator;
    },
    {} as Record<CourseId, CourseProgress>
  );
}

const INITIAL_SUBSCRIPTION_STATE = getSubscriptionState("free");
const INITIAL_DATE_KEY = getTodayDateKey();

const INITIAL_LOCAL_PROGRESS: LocalProgress = {
  selectedCourseId: getDefaultCourseId(),
  subscriptionPlan: "free",
  courseProgressById: getDefaultCourseProgressById(),
  xpTotal: DEFAULT_XP_TOTAL,
  streakDays: DEFAULT_STREAK_DAYS,
  energyCurrent: INITIAL_SUBSCRIPTION_STATE.energyMax,
  energyLastRefilledOn: INITIAL_DATE_KEY,
  dailyCoachUsage: {
    dateKey: INITIAL_DATE_KEY,
    usedCount: 0,
  },
};

const INITIAL_LOCAL_PROGRESS_SNAPSHOT = JSON.stringify(INITIAL_LOCAL_PROGRESS);

export function getInitialLocalProgress(): LocalProgress {
  return INITIAL_LOCAL_PROGRESS;
}

function isCourseId(value: string): value is CourseId {
  return getAllCourses().some((course) => course.id === value);
}

function isSubscriptionPlan(value: string): value is SubscriptionPlan {
  return value === "free" || value === "super";
}

function isLessonIdForCourse(courseId: CourseId, lessonId: string) {
  return getCourseLessonIds(courseId).includes(lessonId);
}

function getFirstIncompleteLessonId(
  courseId: CourseId,
  completedLessonIds: string[]
) {
  return getCourseLessonIds(courseId).find(
    (lessonId) => !completedLessonIds.includes(lessonId)
  );
}

function getFirstPlayableLessonId(courseId: CourseId) {
  return getCourseLessonIds(courseId)[0] ?? null;
}

function getNextLessonIdInSequence(courseId: CourseId, lessonId: string) {
  const lessonIds = getCourseLessonIds(courseId);
  const lessonIndex = lessonIds.indexOf(lessonId);

  if (lessonIndex === -1) {
    return null;
  }

  return lessonIds[lessonIndex + 1] ?? null;
}

function normalizeCourseOutputs(
  courseId: CourseId,
  candidate?: Partial<Record<string, LegacyCourseProjectOutput>>
) {
  if (!candidate) {
    return {};
  }

  return Object.entries(candidate).reduce<Record<string, CourseProjectOutput>>(
    (accumulator, [lessonId, output]) => {
      if (!isLessonIdForCourse(courseId, lessonId)) {
        return accumulator;
      }

      const outputText =
        output?.outputText?.trim() ??
        output?.output?.trim() ??
        output?.preview?.trim() ??
        "";

      if (!outputText) {
        return accumulator;
      }

      accumulator[lessonId] = {
        lessonId,
        outputText,
        createdAt:
          typeof output?.createdAt === "number" ? output.createdAt : 0,
        updatedAt:
          typeof output?.updatedAt === "number"
            ? output.updatedAt
            : typeof output?.createdAt === "number"
              ? output.createdAt
              : 0,
      };

      return accumulator;
    },
    {}
  );
}

function normalizeUnitStateById(
  candidate?: Partial<Record<string, Partial<UnitLessonState>>>
) {
  if (!candidate) {
    return {};
  }

  return Object.entries(candidate).reduce<Record<string, UnitLessonState>>(
    (accumulator, [unitId, unitState]) => {
      const chosenIdeaId = unitState?.chosenIdeaId?.trim();
      const chosenIdeaTitle = unitState?.chosenIdeaTitle?.trim();
      const userGoalSentence = unitState?.userGoalSentence?.trim();

      if (!chosenIdeaId || !chosenIdeaTitle || !userGoalSentence) {
        return accumulator;
      }

      accumulator[unitId] = {
        chosenIdeaId,
        chosenIdeaTitle,
        userGoalSentence,
        updatedAt:
          typeof unitState?.updatedAt === "number" ? unitState.updatedAt : 0,
      };

      return accumulator;
    },
    {}
  );
}

function normalizeCourseProgress(
  courseId: CourseId,
  candidate: LegacyCourseProgress | undefined,
  fallback?: Partial<LegacyCourseProgress>
) {
  const initial = getDefaultCourseProgress(courseId);
  const rawCompleted =
    candidate?.completedLessonIds ??
    fallback?.completedLessonIds ??
    initial.completedLessonIds;
  const completedLessonIds = Array.from(
    new Set(
      rawCompleted.filter((lessonId) => isLessonIdForCourse(courseId, lessonId))
    )
  );
  const firstIncompleteLessonId =
    getFirstIncompleteLessonId(courseId, completedLessonIds) ?? null;
  const rawCurrentLessonId =
    candidate?.currentLessonId ??
    fallback?.currentLessonId ??
    initial.currentLessonId;

  return {
    completedLessonIds,
    currentLessonId:
      rawCurrentLessonId && isLessonIdForCourse(courseId, rawCurrentLessonId)
        ? completedLessonIds.includes(rawCurrentLessonId)
          ? firstIncompleteLessonId
          : rawCurrentLessonId
        : firstIncompleteLessonId,
    outputsByLessonId: {
      ...normalizeCourseOutputs(courseId, fallback?.outputsByLessonId),
      ...normalizeCourseOutputs(courseId, candidate?.outputsByLessonId),
    },
    unitStateById: {
      ...normalizeUnitStateById(fallback?.unitStateById),
      ...normalizeUnitStateById(candidate?.unitStateById),
    },
  };
}

function normalizeEnergyState(
  plan: SubscriptionPlan,
  energyCurrent: number | undefined,
  energyLastRefilledOn: string | undefined
) {
  const today = getTodayDateKey();
  const subscriptionState = getSubscriptionState(plan);

  if (energyLastRefilledOn !== today) {
    return {
      energyCurrent: subscriptionState.energyMax,
      energyLastRefilledOn: today,
    };
  }

  return {
    energyCurrent:
      typeof energyCurrent === "number"
        ? Math.max(0, Math.min(subscriptionState.energyMax, energyCurrent))
        : subscriptionState.energyMax,
    energyLastRefilledOn: today,
  };
}

function normalizeDailyCoachUsage(
  plan: SubscriptionPlan,
  candidate: LegacyDailyCoachUsage | undefined
): DailyCoachUsage {
  const today = getTodayDateKey();
  const usedCountRaw =
    typeof candidate?.usedCount === "number"
      ? candidate.usedCount
      : typeof candidate?.count === "number"
        ? candidate.count
        : 0;
  const sameDay = candidate?.dateKey === today;
  const usedCount = sameDay ? Math.max(0, usedCountRaw) : 0;
  const subscriptionState = getSubscriptionState(plan);

  return {
    dateKey: today,
    usedCount:
      subscriptionState.coachDailyLimit === null
        ? usedCount
        : Math.min(subscriptionState.coachDailyLimit, usedCount),
  };
}

function normalizeProgress(
  value: LegacyLocalProgress | null | undefined
): LocalProgress {
  const initial = getInitialLocalProgress();
  const subscriptionPlan =
    value?.subscriptionPlan && isSubscriptionPlan(value.subscriptionPlan)
      ? value.subscriptionPlan
      : initial.subscriptionPlan;
  const legacyAiEditingProgress: Partial<LegacyCourseProgress> = {
    completedLessonIds: value?.completedLessonIds,
    currentLessonId: value?.currentLessonId,
  };
  const courseProgressById = getAllCourses().reduce<Record<CourseId, CourseProgress>>(
    (accumulator, course) => {
      accumulator[course.id] = normalizeCourseProgress(
        course.id,
        value?.courseProgressById?.[course.id],
        course.id === "ai-editing" ? legacyAiEditingProgress : undefined
      );
      return accumulator;
    },
    {} as Record<CourseId, CourseProgress>
  );
  const energyState = normalizeEnergyState(
    subscriptionPlan,
    value?.energyCurrent,
    value?.energyLastRefilledOn
  );

  return {
    selectedCourseId:
      value?.selectedCourseId && isCourseId(value.selectedCourseId)
        ? value.selectedCourseId
        : initial.selectedCourseId,
    subscriptionPlan,
    courseProgressById,
    xpTotal: typeof value?.xpTotal === "number" ? value.xpTotal : initial.xpTotal,
    streakDays:
      typeof value?.streakDays === "number" ? value.streakDays : initial.streakDays,
    energyCurrent: energyState.energyCurrent,
    energyLastRefilledOn: energyState.energyLastRefilledOn,
    dailyCoachUsage: normalizeDailyCoachUsage(
      subscriptionPlan,
      value?.dailyCoachUsage
    ),
  };
}

function stringifyProgress(progress: LegacyLocalProgress | null | undefined) {
  return JSON.stringify(normalizeProgress(progress));
}

function getCourseProgress(
  progress: LocalProgress,
  courseId = progress.selectedCourseId
) {
  return progress.courseProgressById[courseId];
}

function getCourseTestingResetProgress(courseId: CourseId) {
  return {
    completedLessonIds: [],
    currentLessonId: getFirstPlayableLessonId(courseId),
    outputsByLessonId: {},
    unitStateById: {},
  };
}

function buildStats(
  progress: LocalProgress,
  courseId = progress.selectedCourseId
): StatsData {
  const course = getCourseById(courseId);
  const subscriptionState = getSubscriptionState(progress.subscriptionPlan);

  return {
    selectedCourse: course.title,
    streakDays: progress.streakDays,
    xp: progress.xpTotal,
    energyCurrent: progress.energyCurrent,
    energyMax: subscriptionState.energyMax,
  };
}

export function deriveTopStats(progress: LocalProgress) {
  return buildStats(progress);
}

function getLessonLabel(courseId: CourseId, lessonId: string) {
  return (
    getCourseById(courseId).nodes.find((node) => node.id === lessonId)?.label ??
    lessonId
  );
}

function clampPercent(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function countTotalCompletedLessons(progress: LocalProgress) {
  return Object.values(progress.courseProgressById).reduce(
    (total, courseProgress) => total + courseProgress.completedLessonIds.length,
    0
  );
}

function getAllOutputs(progress: LocalProgress) {
  return Object.entries(progress.courseProgressById)
    .flatMap(([courseId, courseProgress]) =>
      Object.values(courseProgress.outputsByLessonId).map((output) => ({
        courseId: courseId as CourseId,
        ...output,
      }))
    )
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getLocalProgressSnapshot() {
  if (typeof window === "undefined") {
    return INITIAL_LOCAL_PROGRESS_SNAPSHOT;
  }

  return window.localStorage.getItem(STORAGE_KEY) ?? INITIAL_LOCAL_PROGRESS_SNAPSHOT;
}

export function getServerLocalProgressSnapshot() {
  return INITIAL_LOCAL_PROGRESS_SNAPSHOT;
}

export function parseLocalProgressSnapshot(snapshot: string) {
  try {
    return normalizeProgress(JSON.parse(snapshot) as LegacyLocalProgress);
  } catch {
    return getInitialLocalProgress();
  }
}

export function loadLocalProgress() {
  return parseLocalProgressSnapshot(getLocalProgressSnapshot());
}

export function saveLocalProgress(progress: LocalProgress) {
  if (typeof window === "undefined") {
    return progress;
  }

  const normalizedProgress = normalizeProgress(progress);
  window.localStorage.setItem(STORAGE_KEY, stringifyProgress(normalizedProgress));
  window.dispatchEvent(new Event(STORAGE_EVENT));
  return normalizedProgress;
}

export function subscribeToLocalProgress(onStoreChange: () => void) {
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

export function selectCourse(courseId: CourseId) {
  const currentProgress = loadLocalProgress();

  return saveLocalProgress({
    ...currentProgress,
    selectedCourseId: courseId,
  });
}

export function setSubscriptionPlan(plan: SubscriptionPlan) {
  const currentProgress = loadLocalProgress();
  const currentSubscriptionState = getSubscriptionState(currentProgress.subscriptionPlan);
  const nextSubscriptionState = getSubscriptionState(plan);
  const nextEnergyCurrent =
    plan === currentProgress.subscriptionPlan
      ? currentProgress.energyCurrent
      : Math.min(
          nextSubscriptionState.energyMax,
          Math.max(
            currentProgress.energyCurrent,
            Math.min(currentSubscriptionState.energyMax, nextSubscriptionState.energyMax)
          )
        );

  return saveLocalProgress({
    ...currentProgress,
    subscriptionPlan: plan,
    energyCurrent: nextEnergyCurrent,
  });
}

export function resetAllProgress() {
  return saveLocalProgress(getInitialLocalProgress());
}

export function replayCourse(courseId: CourseId) {
  const currentProgress = loadLocalProgress();

  return saveLocalProgress({
    ...currentProgress,
    selectedCourseId: courseId,
    courseProgressById: {
      ...currentProgress.courseProgressById,
      [courseId]: getCourseTestingResetProgress(courseId),
    },
  });
}

export function deriveCoachUsageState(progress: LocalProgress): CoachUsageState {
  const subscriptionState = getSubscriptionState(progress.subscriptionPlan);
  const usedToday = progress.dailyCoachUsage.usedCount;

  if (subscriptionState.coachDailyLimit === null) {
    return {
      usedToday,
      remainingToday: null,
      exhausted: false,
      limitLabel: "Unlimited AI Coach today",
      supportMessage:
        "Super gives you more AI Coach help across hints, examples, and checks.",
    };
  }

  const remainingToday = Math.max(
    0,
    subscriptionState.coachDailyLimit - usedToday
  );

  return {
    usedToday,
    remainingToday,
    exhausted: remainingToday === 0,
    limitLabel: `${remainingToday}/${subscriptionState.coachDailyLimit} coach actions left today`,
    supportMessage:
      "You've used today's free AI Coach help. Come back later or try Super for more guided support.",
  };
}

export function consumeCoachAction() {
  const currentProgress = loadLocalProgress();
  const coachUsage = deriveCoachUsageState(currentProgress);

  if (coachUsage.exhausted) {
    return {
      progress: currentProgress,
      allowed: false,
      coachUsage,
    };
  }

  const nextProgress = saveLocalProgress({
    ...currentProgress,
    dailyCoachUsage: {
      dateKey: getTodayDateKey(),
      usedCount: currentProgress.dailyCoachUsage.usedCount + 1,
    },
  });

  return {
    progress: nextProgress,
    allowed: true,
    coachUsage: deriveCoachUsageState(nextProgress),
  };
}

export function deriveLessonEntryState(
  progress: LocalProgress,
  lessonId: string
): LessonEntryState {
  const course = getCourseForLessonId(lessonId);
  const subscriptionState = getSubscriptionState(progress.subscriptionPlan);
  const coachUsage = deriveCoachUsageState(progress);

  if (!course) {
    return {
      energyCurrent: progress.energyCurrent,
      energyMax: subscriptionState.energyMax,
      needsEnergy: true,
      isReviewMode: false,
      blockedByEnergy: progress.energyCurrent <= 0,
      coachUsage,
      supportMessage:
        "Free learning uses limited energy. Super gives you more learning time and guided support.",
    };
  }

  const isCompleted = getCourseProgress(progress, course.id).completedLessonIds.includes(
    lessonId
  );
  const needsEnergy = !isCompleted;

  return {
    energyCurrent: progress.energyCurrent,
    energyMax: subscriptionState.energyMax,
    needsEnergy,
    isReviewMode: isCompleted,
    blockedByEnergy: needsEnergy && progress.energyCurrent <= 0,
    coachUsage,
    supportMessage:
      "Free learning uses limited energy and limited AI Coach help. Super gives you more learning time and guided support.",
  };
}

export function completeAndAdvance(
  courseId: CourseId,
  lessonId: string,
  outputText?: string,
  structuredOutput?: LessonStructuredOutput
): LessonAdvanceTransition {
  const currentProgress = loadLocalProgress();
  const course = getCourseById(courseId);
  const lesson = getLessonMockData(lessonId);

  if (!lesson || lesson.courseId !== courseId) {
    return {
      progress: currentProgress,
      courseId,
      nextLessonId: getCourseProgress(currentProgress, courseId).currentLessonId,
      completedNow: false,
    };
  }

  if (!course.nodes.some((node) => node.type === "lesson" && node.id === lessonId)) {
    return {
      progress: currentProgress,
      courseId,
      nextLessonId: getCourseProgress(currentProgress, courseId).currentLessonId,
      completedNow: false,
    };
  }

  const courseProgress = getCourseProgress(currentProgress, courseId);
  const trimmedOutput = outputText?.trim() ?? "";
  const existingOutput = courseProgress.outputsByLessonId[lessonId];
  const shouldWriteOutput = Boolean(trimmedOutput);
  const timestamp = Date.now();
  const nextUnitStateById = structuredOutput?.unitState
    ? {
        ...courseProgress.unitStateById,
        [structuredOutput.unitState.unitId]: {
          chosenIdeaId: structuredOutput.unitState.chosenIdeaId,
          chosenIdeaTitle: structuredOutput.unitState.chosenIdeaTitle,
          userGoalSentence: structuredOutput.unitState.userGoalSentence,
          updatedAt: timestamp,
        },
      }
    : courseProgress.unitStateById;
  const nextOutputsByLessonId = shouldWriteOutput
    ? {
        ...courseProgress.outputsByLessonId,
        [lessonId]: {
          lessonId,
          outputText: trimmedOutput,
          createdAt: existingOutput?.createdAt ?? timestamp,
          updatedAt: timestamp,
        },
      }
    : courseProgress.outputsByLessonId;

  if (courseProgress.completedLessonIds.includes(lessonId)) {
    const nextLessonId = getNextLessonIdInSequence(courseId, lessonId);

    const savedProgress = saveLocalProgress({
      ...currentProgress,
      courseProgressById: {
        ...currentProgress.courseProgressById,
        [courseId]: {
          ...courseProgress,
          outputsByLessonId: nextOutputsByLessonId,
          unitStateById: nextUnitStateById,
        },
      },
    });

    return {
      progress: savedProgress,
      courseId,
      nextLessonId,
      completedNow: false,
    };
  }

  const completedLessonIds = [...courseProgress.completedLessonIds, lessonId];
  const nextLessonId =
    getFirstIncompleteLessonId(courseId, completedLessonIds) ?? null;

  const savedProgress = saveLocalProgress({
    ...currentProgress,
    courseProgressById: {
      ...currentProgress.courseProgressById,
      [courseId]: {
        completedLessonIds,
        currentLessonId: nextLessonId,
        outputsByLessonId: nextOutputsByLessonId,
        unitStateById: nextUnitStateById,
      },
    },
    xpTotal: currentProgress.xpTotal + lesson.xpEarned,
    streakDays: currentProgress.streakDays + 1,
    energyCurrent: Math.max(
      0,
      currentProgress.energyCurrent - ENERGY_COST_PER_LESSON
    ),
  });

  return {
    progress: savedProgress,
    courseId,
    nextLessonId,
    completedNow: true,
  };
}

export function deriveHomeScreenData(progress: LocalProgress): HomeScreenData {
  const course = getCourseById(progress.selectedCourseId);
  const courseProgress = getCourseProgress(progress);
  const currentLessonId = courseProgress.currentLessonId;
  const currentLessonBlockedByEnergy =
    currentLessonId !== null && progress.energyCurrent <= 0;

  return {
    stats: buildStats(progress),
    chapter: course.chapter,
    entryNotice: currentLessonBlockedByEnergy
      ? {
          title: "Need energy to start",
          body: "New lessons are paused for now. You can still review completed lessons or check Super for more learning time.",
        }
      : null,
    nodes: course.nodes.map((node) => {
      if (node.type !== "lesson") {
        return node;
      }

      if (courseProgress.completedLessonIds.includes(node.id)) {
        return { ...node, status: "completed" as const };
      }

      if (currentLessonId === node.id) {
        return {
          ...node,
          status: "current" as const,
          blockedByEnergy: currentLessonBlockedByEnergy,
        };
      }

      return { ...node, status: "locked" as const };
    }),
  };
}

function getWeeklyHeatmap(progress: LocalProgress): ProgressHeatmapDay[] {
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const activeDays = Math.min(7, progress.streakDays);
  const xpGain = Math.max(0, progress.xpTotal - DEFAULT_XP_TOTAL);

  return labels.map((label, index) => {
    const isActive = index >= labels.length - activeDays;

    if (!isActive) {
      return { label, level: 0 };
    }

    const intensitySeed =
      xpGain + getCourseProgress(progress).completedLessonIds.length + index;

    return {
      label,
      level: ((intensitySeed % 3) + 1) as 1 | 2 | 3,
    };
  });
}

function getSkillSummary(
  completedLessonsCount: number,
  totalLessonsCount: number
) {
  const ratio =
    totalLessonsCount === 0 ? 0 : completedLessonsCount / totalLessonsCount;
  const basePercent = ratio * 100;

  return [
    {
      label: "Topic planning",
      percent: clampPercent(basePercent + (completedLessonsCount > 0 ? 10 : 0)),
    },
    {
      label: "Audience and style",
      percent: clampPercent(basePercent),
    },
    {
      label: "Final polish",
      percent: clampPercent(basePercent - (completedLessonsCount > 1 ? 0 : 10)),
    },
  ];
}

function getRecentActivity(progress: LocalProgress): ProgressActivity[] {
  const course = getCourseById(progress.selectedCourseId);
  const courseProgress = getCourseProgress(progress);
  const recentOutputs = Object.values(courseProgress.outputsByLessonId)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 3);

  if (recentOutputs.length > 0) {
    return recentOutputs.map((output) => {
      const lesson = getLessonMockData(output.lessonId);

      return {
        id: output.lessonId,
        title: lesson?.title ?? `Lesson ${getLessonLabel(course.id, output.lessonId)}`,
        label: `${getLessonLabel(course.id, output.lessonId)} output saved`,
        xpEarned: lesson?.xpEarned ?? 0,
      };
    });
  }

  const lessonOrder = course.nodes
    .filter((node) => node.type === "lesson")
    .map((node) => node.id);
  const orderedCompletedIds = lessonOrder.filter((lessonId) =>
    courseProgress.completedLessonIds.includes(lessonId)
  );
  const recentCompleted = [...orderedCompletedIds].reverse().slice(0, 3);

  if (recentCompleted.length === 0) {
    return [
      {
        id: "starter",
        title: "Start your next lesson",
        label: "No recent activity yet",
        xpEarned: 0,
      },
    ];
  }

  return recentCompleted.map((lessonId) => {
    const lesson = getLessonMockData(lessonId);

    return {
      id: lessonId,
      title: lesson?.title ?? `Lesson ${getLessonLabel(course.id, lessonId)}`,
      label: `${getLessonLabel(course.id, lessonId)} complete`,
      xpEarned: lesson?.xpEarned ?? 0,
    };
  });
}

function getProfileBadges(progress: LocalProgress): ProfileBadge[] {
  const completedLessonsCount = countTotalCompletedLessons(progress);

  return [
    {
      id: "starter",
      title: "Starter",
      description: "Finish your first lesson",
      unlocked: completedLessonsCount >= 1,
    },
    {
      id: "streak",
      title: "On Fire",
      description: "Keep a 7-day streak",
      unlocked: progress.streakDays >= 7,
    },
    {
      id: "builder",
      title: "Prompt Builder",
      description: "Complete 3 guided lessons",
      unlocked: completedLessonsCount >= 3,
    },
  ];
}

function getRecentProjects(progress: LocalProgress): ProfileProject[] {
  const recentOutputs = getAllOutputs(progress).slice(0, 3);

  if (recentOutputs.length === 0) {
    return [
      {
        id: "empty",
        title: "First project waiting",
        lessonLabel: "No completed lessons yet",
        preview:
          "Complete a guided lesson to start building your AI learning portfolio.",
      },
    ];
  }

  return recentOutputs.map((output) => {
    const lesson = getLessonMockData(output.lessonId);

    return {
      id: output.lessonId,
      title:
        lesson?.title ?? `Project ${getLessonLabel(output.courseId, output.lessonId)}`,
      lessonLabel: `${getCourseById(output.courseId).title} / ${getLessonLabel(
        output.courseId,
        output.lessonId
      )}`,
      preview: output.outputText,
    };
  });
}

function getCourseSummaries(progress: LocalProgress): ProgressCourseSummary[] {
  return getAllCourses().map((course) => {
    const courseProgress = getCourseProgress(progress, course.id);
    const totalLessonsCount = getCourseLessonIds(course.id).length;

    return {
      courseId: course.id,
      courseName: course.title,
      completedLessonsCount: courseProgress.completedLessonIds.length,
      totalLessonsCount,
      nextLessonLabel: courseProgress.currentLessonId
        ? getLessonLabel(course.id, courseProgress.currentLessonId)
        : "Course Complete",
      outputsCount: Object.keys(courseProgress.outputsByLessonId).length,
    };
  });
}

export function deriveProgressScreenData(
  progress: LocalProgress
): ProgressScreenData {
  const course = getCourseById(progress.selectedCourseId);
  const courseProgress = getCourseProgress(progress);
  const totalLessonsCount = getCourseLessonIds(course.id).length;
  const completedLessonsCount = courseProgress.completedLessonIds.length;
  const todayXp = Math.max(0, progress.xpTotal - DEFAULT_XP_TOTAL);
  const subscriptionState = getSubscriptionState(progress.subscriptionPlan);

  return {
    stats: buildStats(progress),
    courseName: course.title,
    todayXp,
    streakDays: progress.streakDays,
    xpTotal: progress.xpTotal,
    energyCurrent: progress.energyCurrent,
    energyMax: subscriptionState.energyMax,
    completedLessonsCount,
    totalLessonsCount,
    nextLessonLabel: courseProgress.currentLessonId
      ? getLessonLabel(course.id, courseProgress.currentLessonId)
      : "Course Complete",
    heatmapDays: getWeeklyHeatmap(progress),
    skillSummary: getSkillSummary(completedLessonsCount, totalLessonsCount),
    recentActivity: getRecentActivity(progress),
    courseSummaries: getCourseSummaries(progress),
  };
}

export function deriveProfileScreenData(
  progress: LocalProgress
): ProfileScreenData {
  const currentCourse = getCourseById(progress.selectedCourseId);
  const totalCompletedLessonsCount = countTotalCompletedLessons(progress);
  const totalLessonCount = getAllCourses().reduce(
    (total, course) => total + getCourseLessonIds(course.id).length,
    0
  );
  const currentCourseProgress = getCourseProgress(progress);

  return {
    stats: buildStats(progress),
    username: mockProfileData.username,
    joinLabel: mockProfileData.joinLabel,
    headline: mockProfileData.headline,
    currentCourse: currentCourse.title,
    totalXp: progress.xpTotal,
    streakDays: progress.streakDays,
    completedLessonsCount: totalCompletedLessonsCount,
    totalLessonsCount: totalLessonCount,
    currentLessonLabel: currentCourseProgress.currentLessonId
      ? getLessonLabel(currentCourse.id, currentCourseProgress.currentLessonId)
      : "Course Complete",
    badges: getProfileBadges(progress),
    recentProjects: getRecentProjects(progress),
  };
}

export function deriveGroupsScreenData(
  progress: LocalProgress
): GroupsScreenData {
  return {
    stats: buildStats(progress),
    currentCourse: getCourseById(progress.selectedCourseId).title,
    streakDays: progress.streakDays,
    totalXp: progress.xpTotal,
    completedLessonsCount: countTotalCompletedLessons(progress),
  };
}

export function deriveCourseCompleteScreenData(
  progress: LocalProgress,
  courseId: CourseId
): CourseCompleteScreenData {
  const course = getCourseById(courseId);
  const courseProgress = getCourseProgress(progress, courseId);
  const totalLessonsCount = getCourseLessonIds(courseId).length;
  const completedLessonsCount = courseProgress.completedLessonIds.length;

  return {
    stats: buildStats(progress, courseId),
    courseId,
    courseTitle: course.title,
    completionMessage:
      completedLessonsCount >= totalLessonsCount
        ? "You finished every playable lesson in this course. Replay it or switch courses whenever you're ready."
        : "You reached the end of the playable lessons in this course for now.",
    completedLessonsCount,
    totalLessonsCount,
    currentLessonLabel: courseProgress.currentLessonId
      ? getLessonLabel(courseId, courseProgress.currentLessonId)
      : "Course Complete",
    outputCount: Object.keys(courseProgress.outputsByLessonId).length,
    otherCourses: getAllCourses()
      .filter((candidate) => candidate.id !== courseId)
      .map((candidate) => ({
        id: candidate.id,
        title: candidate.title,
        stageLabel: candidate.chapter.stageLabel,
        chapterTitle: candidate.chapter.title,
      })),
  };
}
