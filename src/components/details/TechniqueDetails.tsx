
import type { Technique } from "../../types/attack";
import { DetailSection } from "./DetailSection";

interface TechniqueDetailsProps {
  technique: Technique;
  learned: boolean;
  onToggleLearned: (id: string) => void;
}

export function TechniqueDetails({
  technique,
  learned,
  onToggleLearned,
}: TechniqueDetailsProps) {
  return (
    <div className="technique-details">
      <p className="detail-kicker">
        ANA TEKNİK · {technique.id}
      </p>

      <div className="detail-head">
        <h2>{technique.name}</h2>
      </div>

      {technique.description && (
        <DetailSection title="Teknik açıklaması">
          <p>{technique.description}</p>
        </DetailSection>
      )}

      <div className="detail-actions">
        <button
          type="button"
          className={learned ? "primary on" : "primary"}
          onClick={() => onToggleLearned(technique.id)}
        >
          {learned ? "Öğrenildi ✓" : "Öğrenildi olarak işaretle"}
        </button>

        <a href={technique.url} target="_blank" rel="noreferrer">
          MITRE kaynağı ↗
        </a>
      </div>

      {technique.detection && (
        <DetailSection title="Tespit yöntemleri">
          <p>{technique.detection}</p>
        </DetailSection>
      )}

      {technique.mitigation && (
        <DetailSection title="Önleme yöntemleri">
          <p>{technique.mitigation}</p>
        </DetailSection>
      )}

      <DetailSection
        title={`Alt teknikler (${technique.subtechniques.length})`}
      >
        {technique.subtechniques.length > 0 ? (
          <div className="subtech-list">
            {technique.subtechniques.map((sub) => (
              <article key={sub.id} className="subtech">
                <span>{sub.id}</span>
                <h4>{sub.name}</h4>

                {sub.description && <p>{sub.description}</p>}

                <a href={sub.url} target="_blank" rel="noreferrer">
                  MITRE kaynağı ↗
                </a>
              </article>
            ))}
          </div>
        ) : (
          <p>Bu ana tekniğe bağlı alt teknik bulunmuyor.</p>
        )}
      </DetailSection>
    </div>
  );
}
