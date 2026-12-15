
const STORAGE_KEY = "terrarium_user_preferences";

export function getSavedPreferences() {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function savePreferences(preferences) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...preferences,
      onboardingCompleted: true,
      updatedAt: new Date().toISOString(),
    })
  );
}

export function hasCompletedOnboarding() {
  return Boolean(getSavedPreferences()?.onboardingCompleted);
}
