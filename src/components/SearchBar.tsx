interface Props {
  search: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({ search, onSearch }: Props) {
  return (
    <input
      type="text"
      placeholder="Buscar criptomoneda..."
      value={search}
      onChange={e => onSearch(e.target.value)}
      aria-label="Buscar criptomoneda"
    />
  );
}