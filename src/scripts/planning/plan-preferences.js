import { readQuery, writeQuery } from "../core/url-state.js";

const key = "lo-trinh-ai:ke-hoach";

export const planScope = (scope) => (scope === "lean" ? "lean" : "full");

// Ghi rõ phạm vi trong liên kết để mở ở tab khác vẫn được cùng kế hoạch.
export function planQuery(goal, scope) {
  return new URLSearchParams({ goal, scope }).toString();
}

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

export function readPathScope() {
  const scope = readQuery().get("scope");
  return scope === null ? readPlanPreferences().scope : planScope(scope);
}

export function changePathScope(scope) {
  // Cố định giá trị cũ trước khi ghi lựa chọn mới để nút Quay lại khôi phục đúng phạm vi.
  const saved = readPlanPreferences();
  if (!readQuery().has("scope")) writeQuery({ scope: saved.scope }, { replace: true });
  savePlanPreferences({ ...saved, scope });
  writeQuery({ scope });
}
