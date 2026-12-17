import type { LearnStatus } from "../../types/attack";

interface FilterBarProps {
  platform: string;
  status: LearnStatus;
  platforms: string[];
  onPlatformChange: (platform: string) => void;
  onStatusChange: (status: LearnStatus) => void;
}

export function FilterBar({
  platform,
  status,
  platforms,
  onPlatformChange,
  onStatusChange,
}: FilterBarProps) {
  return (
    <>
      <label className="filter-group">
        <span>Platform</span>
        <select value={platform} onChange={(event) => onPlatformChange(event.target.value)}>
          <option value="all">Tümü</option>
          {platforms.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-group">
        <span>Durum</span>
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value as LearnStatus)}
        >
          <option value="all">Tümü</option>
          <option value="new">Yeni</option>
          <option value="learned">Öğrenilen</option>
        </select>
      </label>
    </>
  );
}
