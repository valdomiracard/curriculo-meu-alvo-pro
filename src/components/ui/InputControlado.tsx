interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const InputControlado = ({ value, onChange, placeholder }: Props) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full border p-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
);
