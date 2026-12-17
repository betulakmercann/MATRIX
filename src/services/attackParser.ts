
import type {
  AttackDataset,
  SubTechnique,
  Technique,
  Tactic,
} from "../types/attack";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is string =>
      typeof item === "string" && item.length > 0
  );
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function parseSubTechnique(value: unknown): SubTechnique | null {
  if (!value || typeof value !== "object") return null;

  const raw = value as Record<string, unknown>;
  const id = asString(raw.id);
  const name = asString(raw.name);

  if (!id || !name) return null;

  return {
    id,
    name,
    description: asString(raw.description),
    url: asString(
      raw.url,
      `https://attack.mitre.org/techniques/${id.replace(".", "/")}/`
    ),
    platforms: asStringList(raw.platforms),
    detection: asString(raw.detection),
    mitigation: asString(raw.mitigation),
  };
}

function parseTechnique(value: unknown): Technique | null {
  if (!value || typeof value !== "object") return null;

  const raw = value as Record<string, unknown>;
  const id = asString(raw.id);
  const name = asString(raw.name);

  if (!id || !name) return null;

  const subtechniques = Array.isArray(raw.subtechniques)
    ? raw.subtechniques
        .map(parseSubTechnique)
        .filter((item): item is SubTechnique => item !== null)
    : [];

  return {
    id,
    name,
    description: asString(raw.description),
    tactics: asStringList(raw.tactics),
    platforms: asStringList(raw.platforms),
    url: asString(
      raw.url,
      `https://attack.mitre.org/techniques/${id.replace(".", "/")}/`
    ),
    detection: asString(raw.detection),
    mitigation: asString(raw.mitigation),
    subtechniques,
    dataSources: asStringList(raw.dataSources),
    isSubTechnique: asBoolean(raw.isSubTechnique),
    revoked: asBoolean(raw.revoked),
    deprecated: asBoolean(raw.deprecated),
  };
}

function parseTactic(value: unknown): Tactic | null {
  if (!value || typeof value !== "object") return null;

  const raw = value as Record<string, unknown>;
  const id = asString(raw.id);
  const name = asString(raw.name);

  if (!id || !name) return null;

  return {
    id,
    name,
    shortName: asString(raw.shortName),
    description: asString(raw.description),
    order: typeof raw.order === "number" ? raw.order : 0,
    color: asString(raw.color, "#A855F7"),
  };
}

export function parseDataset(value: unknown): AttackDataset {
  const raw =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};

  const techniques = Array.isArray(raw.techniques)
    ? raw.techniques
        .map(parseTechnique)
        .filter((item): item is Technique => item !== null)
    : [];

  const tactics = Array.isArray(raw.tactics)
    ? raw.tactics
        .map(parseTactic)
        .filter((item): item is Tactic => item !== null)
    : [];

  return {
    version: asString(raw.version, "unknown"),
    source: asString(raw.source, "https://attack.mitre.org"),
    lastUpdated: asString(raw.lastUpdated),
    techniques,
    tactics,
  };
}
