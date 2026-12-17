
import { useMemo } from "react";
import {
  getDatasetMeta,
  getPlatforms,
  getTactics,
  getTechniques,
} from "../services/attackService";
import type { Tactic, Technique, TechniqueFilters } from "../types/attack";

export interface TechniqueView {
  tactics: Tactic[];
  byTactic: Map<string, Technique[]>;
  all: Technique[];
  matchCount: number;
  platforms: string[];
  version: string;
}

function matchesQuery(technique: Technique, query: string): boolean {
  if (!query) return true;

  const haystack = [
    technique.id,
    technique.name,
    technique.description,
    ...technique.subtechniques.flatMap((sub) => [
      sub.id,
      sub.name,
      sub.description,
    ]),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function useTechniques(
  filters: TechniqueFilters,
  learned: ReadonlySet<string>,
): TechniqueView {
  const all = useMemo(() => getTechniques(), []);
  const tactics = useMemo(() => getTactics(), []);
  const platforms = useMemo(() => getPlatforms(), []);
  const version = useMemo(() => getDatasetMeta().version, []);

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return all.filter((technique) => {
      if (
        filters.platform !== "all" &&
        !technique.platforms.includes(filters.platform)
      ) {
        return false;
      }

      const isLearned = learned.has(technique.id);

      if (filters.status === "learned" && !isLearned) return false;
      if (filters.status === "new" && isLearned) return false;

      return matchesQuery(technique, query);
    });
  }, [all, filters.platform, filters.query, filters.status, learned]);

  const byTactic = useMemo(() => {
    const grouped = new Map<string, Technique[]>();

    for (const tactic of tactics) {
      grouped.set(tactic.id, []);
    }

    for (const technique of filtered) {
      for (const tactic of tactics) {
        const aliases = [
          tactic.id,
          tactic.shortName,
          tactic.name,
        ].map((value) => value.toLowerCase());

        const matches = technique.tactics.some((techniqueTactic) =>
          aliases.includes(techniqueTactic.toLowerCase())
        );

        if (matches) {
          grouped.get(tactic.id)?.push(technique);
        }
      }
    }

    return grouped;
  }, [filtered, tactics]);

  return {
    tactics,
    byTactic,
    all,
    matchCount: filtered.length,
    platforms,
    version,
  };
}
