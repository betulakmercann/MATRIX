interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="search">
      <span>Ara</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Teknik adı veya T-kodu"
        type="search"
      />
    </label>
  );
}
