
export interface SubTechnique {
  id: string;
  name: string;
  description: string;
  url: string;
  platforms: string[];
  detection: string;
  mitigation: string;
}

export interface Technique {
  id: string;
  name: string;
  description: string;
  tactics: string[];
  platforms: string[];
  url: string;
  detection: string;
  mitigation: string;
  subtechniques: SubTechnique[];
  dataSources: string[];
  isSubTechnique: boolean;
  revoked: boolean;
  deprecated: boolean;
}

export interface Tactic {
  id: string;
  name: string;
  shortName: string;
  description: string;
  order: number;
  color: string;
}

export interface AttackDataset {
  version: string;
  source: string;
  lastUpdated: string;
  techniques: Technique[];
  tactics: Tactic[];
}

export type LearnStatus = "all" | "learned" | "new";

export type AttackDomain = "enterprise" | "mobile" | "ics";

export interface TechniqueFilters {
  query: string;
  platform: string;
  status: LearnStatus;
  tactic: string;
  domain: AttackDomain;
}
