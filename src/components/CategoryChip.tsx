interface CategoryChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function CategoryChip({ label, active, onClick }: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={`pixel-border px-4 py-1.5 font-body font-extrabold text-xs transition-colors ${
        active ? 'bg-ink text-cloud' : 'bg-cloud text-ink hover:bg-cloud-deep'
      }`}
    >
      {label}
    </button>
  );
}
