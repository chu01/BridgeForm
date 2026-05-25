const STORAGE_PREFIX = "bridgeform_";

export function saveAnswers<T extends Record<string, unknown>>(
  formId: string,
  answers: T
): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${STORAGE_PREFIX}${formId}`, JSON.stringify(answers));
}

export function loadAnswers<T extends Record<string, unknown>>(
  formId: string
): Partial<T> | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(`${STORAGE_PREFIX}${formId}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Partial<T>;
  } catch {
    return null;
  }
}

export function clearAnswers(formId: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(`${STORAGE_PREFIX}${formId}`);
}
