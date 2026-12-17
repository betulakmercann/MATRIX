import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "matrix.learned";

function readStoredIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function useLearningProgress() {
  const [learned, setLearned] = useState<Set<string>>(() => new Set(readStoredIds()));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...learned]));
  }, [learned]);

  const isLearned = useCallback((id: string) => learned.has(id), [learned]);

  const toggle = useCallback((id: string) => {
    setLearned((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => setLearned(new Set()), []);

  return { learned, count: learned.size, isLearned, toggle, clear };
}
