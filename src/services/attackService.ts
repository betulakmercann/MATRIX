
import rawDataset from "../data/attack-data.json";
import tacticTranslations from "../data/tr/tactics.json";
import techniqueTranslations from "../data/tr/techniques.json";

import type {
  Tactic,
  Technique,
  SubTechnique,
} from "../types/attack";

import { parseDataset } from "./attackParser";

interface Translation {
  name?: string;
  description?: string;
  subtechniques?: Record<string, Translation>;
}

const dataset = parseDataset(rawDataset);

const translatedTechniques =
  techniqueTranslations as Record<string, Translation>;

const translatedTactics =
  tacticTranslations as Record<string, Translation>;

function translateSubTechnique(
  sub: SubTechnique,
  translations: Record<string, Translation>
): SubTechnique {
  const translation = translations[sub.id];

  return {
    ...sub,
    name: translation?.name || "Türkçe çeviri hazırlanıyor",
    description: translation?.description || "",
    detection: "",
    mitigation: "",
  };
}

function translateTechnique(technique: Technique): Technique {
  const translation = translatedTechniques[technique.id];

  return {
    ...technique,
    name: translation?.name || "Türkçe çeviri hazırlanıyor",
    description: translation?.description || "",
    detection: "",
    mitigation: "",
    subtechniques: technique.subtechniques.map((sub) =>
      translateSubTechnique(
        sub,
        translation?.subtechniques || {}
      )
    ),
  };
}

export function getDatasetMeta(): {
  version: string;
  source: string;
} {
  return {
    version: dataset.version,
    source: dataset.source,
  };
}

export function getTactics(): Tactic[] {
  return [...dataset.tactics]
    .map((tactic) => {
      const translation = translatedTactics[tactic.shortName];

      return {
        ...tactic,
        name: translation?.name || "Türkçe çeviri hazırlanıyor",
        description: translation?.description || "",
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getTechniques(): Technique[] {
  return dataset.techniques.map(translateTechnique);
}

export function getTechniqueById(
  id: string
): Technique | undefined {
  return getTechniques().find(
    (technique) => technique.id === id
  );
}

export function getPlatforms(): string[] {
  const platforms = new Set<string>();

  for (const technique of dataset.techniques) {
    for (const platform of technique.platforms) {
      platforms.add(platform);
    }

    for (const sub of technique.subtechniques) {
      for (const platform of sub.platforms) {
        platforms.add(platform);
      }
    }
  }

  return [...platforms].sort((a, b) =>
    a.localeCompare(b)
  );
}
