import {
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
  selectCourse,
} from "@/lib/localProgress";
import type { CourseId } from "@/lib/mockCourses";

const ONBOARDING_KEY = "ailab-onboarding-v1";
const ONBOARDING_EVENT = "ailab-onboarding-change";

type OnboardingState = {
  completed: boolean;
};

const INITIAL_ONBOARDING_STATE: OnboardingState = {
  completed: false,
};

const INITIAL_ONBOARDING_SNAPSHOT = JSON.stringify(INITIAL_ONBOARDING_STATE);

function normalizeOnboardingState(
  value: Partial<OnboardingState> | null | undefined
): OnboardingState {
  return {
    completed: Boolean(value?.completed),
  };
}

function stringifyOnboardingState(
  value: Partial<OnboardingState> | null | undefined
) {
  return JSON.stringify(normalizeOnboardingState(value));
}

export function getLocalOnboardingSnapshot() {
  if (typeof window === "undefined") {
    return INITIAL_ONBOARDING_SNAPSHOT;
  }

  const onboardingSnapshot = window.localStorage.getItem(ONBOARDING_KEY);

  if (onboardingSnapshot) {
    return onboardingSnapshot;
  }

  const progressSnapshot = window.localStorage.getItem("ailab-local-progress-v1");

  if (progressSnapshot) {
    return JSON.stringify({ completed: true });
  }

  return INITIAL_ONBOARDING_SNAPSHOT;
}

export function getServerLocalOnboardingSnapshot() {
  return INITIAL_ONBOARDING_SNAPSHOT;
}

export function parseLocalOnboardingSnapshot(snapshot: string) {
  try {
    return normalizeOnboardingState(JSON.parse(snapshot) as Partial<OnboardingState>);
  } catch {
    return INITIAL_ONBOARDING_STATE;
  }
}

export function subscribeToLocalOnboarding(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleChange = () => {
    onStoreChange();
  };

  window.addEventListener("storage", handleChange);
  window.addEventListener(ONBOARDING_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(ONBOARDING_EVENT, handleChange);
  };
}

export function completeOnboarding(selectedCourseId: CourseId) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      ONBOARDING_KEY,
      stringifyOnboardingState({ completed: true })
    );
    window.dispatchEvent(new Event(ONBOARDING_EVENT));
  }

  return selectCourse(selectedCourseId);
}

export function resetOnboardingForTesting() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    ONBOARDING_KEY,
    stringifyOnboardingState({ completed: false })
  );
  window.dispatchEvent(new Event(ONBOARDING_EVENT));
}

export function hasCompletedOnboarding() {
  return parseLocalOnboardingSnapshot(getLocalOnboardingSnapshot()).completed;
}

export {
  ONBOARDING_KEY,
  getLocalProgressSnapshot,
  getServerLocalProgressSnapshot,
};
