interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const TextareaControlado = ({ value, onChange, placeholder }: Props) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full border p-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    rows={4}
  />
);
