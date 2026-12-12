export type DemoProfile = {
  displayName: string;
};

const PROFILE_KEY = "skillverse.demo.profile.v1";
const SAVED_IDS_KEY = "skillverse.demo.saved.v1";

export function parseDemoProfile(value: string | null): DemoProfile | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "displayName" in parsed &&
      typeof parsed.displayName === "string" &&
      parsed.displayName.trim().length > 0
    ) {
      return { displayName: parsed.displayName.trim() };
    }
  } catch {
    return null;
  }
  return null;
}

export function readDemoProfile(): DemoProfile | null {
  if (typeof window === "undefined") return null;
  try {
    return parseDemoProfile(window.localStorage.getItem(PROFILE_KEY));
  } catch {
    return null;
  }
}

export function writeDemoProfile(profile: DemoProfile): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}

export function clearDemoProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // The in-memory session still ends when storage is unavailable.
  }
}

export function readSavedIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(SAVED_IDS_KEY) ?? "[]");
    return Array.isArray(saved) && saved.every((item) => typeof item === "string") ? saved : [];
  } catch {
    return [];
  }
}

export function writeSavedIds(ids: string[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(SAVED_IDS_KEY, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}

export function toggleSavedId(currentIds: string[], id: string): string[] {
  return currentIds.includes(id) ? currentIds.filter((currentId) => currentId !== id) : [...currentIds, id];
}