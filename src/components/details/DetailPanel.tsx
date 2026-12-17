
import type { Technique } from "../../types/attack";
import { TechniqueDetails } from "./TechniqueDetails";


interface DetailPanelProps {
  technique: Technique | null;
  learned: boolean;
  onToggleLearned: (id: string) => void;
}

export function DetailPanel({
  technique,
  learned,
  onToggleLearned,
}: DetailPanelProps) {
  return (
    <aside className="detail">
      {technique ? (
        <TechniqueDetails
          technique={technique}
          learned={learned}
          onToggleLearned={onToggleLearned}
        />
      ) : (
        <div className="detail-empty">
          <p className="detail-kicker">TEKNİK DETAYLARI</p>
          <h2>Bir teknik seç</h2>
          <p>
            Ana teknik kutularından birine tıklayarak açıklamasını,
            tespit yöntemlerini ve alt tekniklerini burada inceleyebilirsin.
          </p>
        </div>
      )}
    </aside>
  );
}
