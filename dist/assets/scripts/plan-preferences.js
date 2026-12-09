const key = "lo-trinh-ai:ke-hoach";

export const planScope = (scope) => scope === "lean" ? "lean" : "full";

export function readPlanPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return { goal: saved?.goal ?? "core", scope: planScope(saved?.scope) };
  } catch {
    return { goal: "core", scope: "full" };
  }
}

export function savePlanPreferences(plan) {
  try {
    localStorage.setItem(key, JSON.stringify(plan));
  } catch {
    // URL settings are still available if local storage is disabled.
  }
}
