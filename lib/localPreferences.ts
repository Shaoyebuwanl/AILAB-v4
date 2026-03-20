const PREFERENCES_KEY = "ailab-preferences-v1";
const PREFERENCES_EVENT = "ailab-preferences-change";

export type LocalPreferences = {
  soundEffectsEnabled: boolean;
  dailyReminderEnabled: boolean;
  themePreference: "light" | "system";
};

const INITIAL_PREFERENCES: LocalPreferences = {
  soundEffectsEnabled: true,
  dailyReminderEnabled: false,
  themePreference: "light",
};

const INITIAL_PREFERENCES_SNAPSHOT = JSON.stringify(INITIAL_PREFERENCES);

function normalizePreferences(
  value: Partial<LocalPreferences> | null | undefined
): LocalPreferences {
  return {
    soundEffectsEnabled:
      typeof value?.soundEffectsEnabled === "boolean"
        ? value.soundEffectsEnabled
        : INITIAL_PREFERENCES.soundEffectsEnabled,
    dailyReminderEnabled:
      typeof value?.dailyReminderEnabled === "boolean"
        ? value.dailyReminderEnabled
        : INITIAL_PREFERENCES.dailyReminderEnabled,
    themePreference:
      value?.themePreference === "system" || value?.themePreference === "light"
        ? value.themePreference
        : INITIAL_PREFERENCES.themePreference,
  };
}

function stringifyPreferences(
  value: Partial<LocalPreferences> | null | undefined
) {
  return JSON.stringify(normalizePreferences(value));
}

export function getLocalPreferencesSnapshot() {
  if (typeof window === "undefined") {
    return INITIAL_PREFERENCES_SNAPSHOT;
  }

  return (
    window.localStorage.getItem(PREFERENCES_KEY) ?? INITIAL_PREFERENCES_SNAPSHOT
  );
}

export function getServerLocalPreferencesSnapshot() {
  return INITIAL_PREFERENCES_SNAPSHOT;
}

export function parseLocalPreferencesSnapshot(snapshot: string) {
  try {
    return normalizePreferences(JSON.parse(snapshot) as Partial<LocalPreferences>);
  } catch {
    return INITIAL_PREFERENCES;
  }
}

export function loadLocalPreferences() {
  return parseLocalPreferencesSnapshot(getLocalPreferencesSnapshot());
}

export function saveLocalPreferences(preferences: LocalPreferences) {
  if (typeof window === "undefined") {
    return preferences;
  }

  const normalizedPreferences = normalizePreferences(preferences);
  window.localStorage.setItem(
    PREFERENCES_KEY,
    stringifyPreferences(normalizedPreferences)
  );
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
  return normalizedPreferences;
}

export function subscribeToLocalPreferences(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleChange = () => {
    onStoreChange();
  };

  window.addEventListener("storage", handleChange);
  window.addEventListener(PREFERENCES_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(PREFERENCES_EVENT, handleChange);
  };
}

export function updateLocalPreferences(
  nextValues: Partial<LocalPreferences>
) {
  const currentPreferences = loadLocalPreferences();

  return saveLocalPreferences({
    ...currentPreferences,
    ...nextValues,
  });
}
