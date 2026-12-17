
import type { Tactic, Technique } from "../../types/attack";
import { TechniqueTile } from "./TechniqueTile";

interface TacticColumnProps {
  tactic: Tactic;
  techniques: Technique[];
  selectedId: string | null;
  isLearned: (id: string) => boolean;
  onSelect: (id: string) => void;
}

export function TacticColumn({
  tactic,
  techniques,
  selectedId,
  isLearned,
  onSelect,
}: TacticColumnProps) {
  return (
    <section
      className="tactic"
      aria-label={tactic.name}
      style={{ "--tactic-color": tactic.color || "#A855F7" } as React.CSSProperties}
    >
      <header className="tactic-head">
        <h2>{tactic.shortName}</h2>
        <p>{tactic.description}</p>
        <div className="tactic-count">
          {techniques.length} teknik
        </div>
      </header>

      <div className="tactic-list">
        {techniques.length === 0 ? (
          <p className="tactic-empty">Bu kategoride teknik bulunmuyor.</p>
        ) : (
          techniques.map((technique) => (
            <TechniqueTile
              key={technique.id}
              technique={technique}
              selected={selectedId === technique.id}
              learned={isLearned(technique.id)}
              onSelect={onSelect}
            />
          ))
        )}
      </div>
    </section>
  );
}
