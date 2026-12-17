import type { Tactic, Technique } from "../../types/attack";
import { TacticColumn } from "./TacticColumn";

interface AttackMatrixProps {
  tactics: Tactic[];
  byTactic: Map<string, Technique[]>;
  selectedId: string | null;
  isLearned: (id: string) => boolean;
  onSelect: (id: string) => void;
}

export function AttackMatrix({
  tactics,
  byTactic,
  selectedId,
  isLearned,
  onSelect,
}: AttackMatrixProps) {
  return (
    <div className="matrix">
      {tactics.map((tactic) => (
        <TacticColumn
          key={tactic.id}
          tactic={tactic}
          techniques={byTactic.get(tactic.id) ?? []}
          selectedId={selectedId}
          isLearned={isLearned}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
