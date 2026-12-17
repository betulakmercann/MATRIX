
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_URL =
  "https://raw.githubusercontent.com/mitre-attack/attack-stix-data/master/enterprise-attack/enterprise-attack.json";

const OUTPUT_PATH = path.resolve(
  __dirname,
  "../src/data/attack-data.json"
);

type StixObject = {
  id: string;
  type: string;
  name?: string;
  description?: string;
  revoked?: boolean;
  x_mitre_deprecated?: boolean;
  x_mitre_is_subtechnique?: boolean;
  x_mitre_platforms?: string[];
  x_mitre_shortname?: string;
  x_mitre_domains?: string[];
  x_mitre_detection?: string;
  x_mitre_data_sources?: string[];
  x_mitre_version?: string;
  external_references?: Array<{
    source_name?: string;
    external_id?: string;
    url?: string;
  }>;
  kill_chain_phases?: Array<{
    kill_chain_name?: string;
    phase_name?: string;
  }>;
  tactic_refs?: string[];
  relationship_type?: string;
  source_ref?: string;
  target_ref?: string;
};

type StixBundle = {
  objects: StixObject[];
};

function getExternalId(object: StixObject): string {
  return (
    object.external_references?.find(
      (reference) => reference.source_name === "mitre-attack"
    )?.external_id ?? ""
  );
}

function getAttackUrl(object: StixObject): string {
  return (
    object.external_references?.find(
      (reference) => reference.source_name === "mitre-attack"
    )?.url ?? "https://attack.mitre.org/"
  );
}

function getTacticColor(shortName: string): string {
  const colors: Record<string, string> = {
    reconnaissance: "#E11D48",
    "resource-development": "#F97316",
    "initial-access": "#EC4899",
    execution: "#F97316",
    persistence: "#EAB308",
    "privilege-escalation": "#00C875",
    "defense-evasion": "#06B6D4",
    "credential-access": "#2563EB",
    discovery: "#4F46E5",
    "lateral-movement": "#7C3AED",
    collection: "#A21CAF",
    "command-and-control": "#DB2777",
    exfiltration: "#C026D3",
    impact: "#6D28D9"
  };

  return colors[shortName] ?? "#A855F7";
}

async function main() {
  console.log("MITRE ATT&CK verisi indiriliyor...");

  const response = await fetch(SOURCE_URL);

  if (!response.ok) {
    throw new Error(
      `MITRE verisi indirilemedi: HTTP ${response.status}`
    );
  }

  const bundle = (await response.json()) as StixBundle;

  if (!Array.isArray(bundle.objects)) {
    throw new Error("İndirilen STIX verisi geçerli bir objects listesi içermiyor.");
  }

  const objects = bundle.objects;

  const activeObjects = objects.filter(
    (object) =>
      !object.revoked &&
      !object.x_mitre_deprecated &&
      object.x_mitre_domains?.includes("enterprise-attack")
  );

  const techniques = activeObjects.filter(
    (object) => object.type === "attack-pattern"
  );

  const relationships = objects.filter(
    (object) =>
      object.type === "relationship" &&
      !object.revoked &&
      !object.x_mitre_deprecated
  );

  const tacticObjects = activeObjects.filter(
    (object) => object.type === "x-mitre-tactic"
  );

  const matrix = activeObjects.find(
    (object) =>
      object.type === "x-mitre-matrix" &&
      object.name?.toLowerCase().includes("enterprise")
  );

  if (!matrix) {
    throw new Error("Enterprise ATT&CK Matrix bulunamadı.");
  }

  const tacticOrder = new Map<string, number>();

  matrix.tactic_refs?.forEach((id, index) => {
    tacticOrder.set(id, index);
  });

  const tactics = tacticObjects
    .map((tactic) => {
      const shortName = tactic.x_mitre_shortname ?? "";

      return {
        id: tactic.id,
        name: tactic.name ?? shortName,
        shortName,
        description: tactic.description ?? "",
        order: tacticOrder.get(tactic.id) ?? 999,
        color: getTacticColor(shortName)
      };
    })
    .sort((a, b) => a.order - b.order);

  const parentBySubTechnique = new Map<string, string>();

  for (const relationship of relationships) {
    if (
      relationship.relationship_type === "subtechnique-of" &&
      relationship.source_ref &&
      relationship.target_ref
    ) {
      parentBySubTechnique.set(
        relationship.source_ref,
        relationship.target_ref
      );
    }
  }

  const parsedTechniques = techniques
    .filter((technique) => !technique.x_mitre_is_subtechnique)
    .map((technique) => {
      const id = getExternalId(technique);

      const subtechniques = techniques
        .filter(
          (candidate) =>
            candidate.x_mitre_is_subtechnique === true &&
            parentBySubTechnique.get(candidate.id) === technique.id
        )
        .map((sub) => ({
          id: getExternalId(sub),
          name: sub.name ?? "",
          description: sub.description ?? "",
          url: getAttackUrl(sub),
          platforms: sub.x_mitre_platforms ?? [],
          detection: sub.x_mitre_detection ?? "",
          mitigation: ""
        }))
        .filter((sub) => sub.id && sub.name)
        .sort((a, b) => a.id.localeCompare(b.id));

      const tacticNames =
        technique.kill_chain_phases
          ?.filter(
            (phase) => phase.kill_chain_name === "mitre-attack"
          )
          .map((phase) => phase.phase_name ?? "")
          .filter(Boolean) ?? [];

      return {
        id,
        name: technique.name ?? "",
        description: technique.description ?? "",
        tactics: tacticNames,
        platforms: technique.x_mitre_platforms ?? [],
        url: getAttackUrl(technique),
        detection: technique.x_mitre_detection ?? "",
        mitigation: "",
        subtechniques,
        dataSources: technique.x_mitre_data_sources ?? [],
        isSubTechnique: false,
        revoked: false,
        deprecated: false
      };
    })
    .filter((technique) => technique.id && technique.name)
    .sort((a, b) => a.id.localeCompare(b.id));

  if (parsedTechniques.length === 0) {
    throw new Error("Hiçbir aktif Enterprise ATT&CK tekniği bulunamadı.");
  }

  const collection = objects.find(
    (object) =>
      object.type === "x-mitre-collection" &&
      object.x_mitre_domains?.includes("enterprise-attack")
  );

  const output = {
    version: collection?.x_mitre_version ?? "latest",
    source: "https://attack.mitre.org/",
    lastUpdated: new Date().toISOString(),
    techniques: parsedTechniques,
    tactics
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), {
    recursive: true
  });

  fs.writeFileSync(
    OUTPUT_PATH,
    JSON.stringify(output, null, 2),
    "utf-8"
  );

  const subTechniqueCount = parsedTechniques.reduce(
    (total, technique) =>
      total + technique.subtechniques.length,
    0
  );

  console.log("\nMITRE ATT&CK senkronizasyonu tamamlandı.");
  console.log("------------------------------------");
  console.log(`Sürüm: ${output.version}`);
  console.log(`Taktik: ${tactics.length}`);
  console.log(`Ana teknik: ${parsedTechniques.length}`);
  console.log(`Alt teknik: ${subTechniqueCount}`);
  console.log(`Toplam: ${parsedTechniques.length + subTechniqueCount}`);
  console.log(`Dosya: ${OUTPUT_PATH}`);
}

main().catch((error: unknown) => {
  console.error("Veri senkronizasyonu başarısız:", error);
  process.exitCode = 1;
});
