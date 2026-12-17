
import type { Technique } from "../../types/attack";

interface TechniqueTileProps {
  technique: Technique;
  selected: boolean;
  learned: boolean;
  onSelect: (id: string) => void;
}

export function TechniqueTile({
  technique,
  selected,
  learned,
  onSelect,
}: TechniqueTileProps) {
  const className = [
    "tile",
    selected ? "selected" : "",
    learned ? "learned" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={className}
      aria-label={`${technique.id} - ${technique.name}`}
      aria-pressed={selected}
      title={`${technique.id} · ${technique.name}`}
      onClick={() => onSelect(technique.id)}
    >
      <span className="tile-id">{technique.id}</span>
    </button>
  );
}
