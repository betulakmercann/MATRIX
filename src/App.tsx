
import { useMemo, useState } from "react";
import { AttackMatrix } from "./components/matrix/AttackMatrix";
import { DetailPanel } from "./components/details/DetailPanel";
import { SearchBar } from "./components/search/SearchBar";
import { useLearningProgress } from "./hooks/useLearningProgress";
import { useTechniques } from "./hooks/useTechniques";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const progress = useLearningProgress();

  const view = useTechniques(
    {
      query,
      platform: "all",
      status: "all",
      tactic: "all",
      domain: "enterprise",
    },
    progress.learned
  );

  const selected = useMemo(
    () =>
      view.all.find(
        (technique) => technique.id === selectedId
      ) ?? null,
    [selectedId, view.all]
  );

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <img
            src="/logo.png"
            alt="MATRIX — MITRE ATT&CK Enterprise"
          />
        </div>

        <SearchBar value={query} onChange={setQuery} />
      </header>

      <main className="workspace">
        <div className="matrix-wrap">
          <AttackMatrix
            tactics={view.tactics}
            byTactic={view.byTactic}
            selectedId={selectedId}
            isLearned={progress.isLearned}
            onSelect={setSelectedId}
          />
        </div>

        <DetailPanel
          technique={selected}
          learned={selected ? progress.isLearned(selected.id) : false}
          onToggleLearned={progress.toggle}
        />
      </main>
    </div>
  );
}
