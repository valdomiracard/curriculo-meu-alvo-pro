interface Props {
  onClick: () => void;
  label?: string;
}

export const BotaoAdicionar = ({ onClick, label = "Adicionar" }: Props) => (
  <button
    type="button"
    onClick={onClick}
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-2"
  >
    {label}
  </button>
);
