interface ChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  variant?: 'neutral' | 'positive' | 'negative';
}

/**
 * A small pill‑shaped toggle used for filters and timeframe selection. Uses
 * semantic colours based on variant. Applies aria-pressed to expose state
 * to assistive tech.
 */
export default function Chip({ label, selected, onClick, variant = 'neutral' }: ChipProps) {
  let baseClasses = 'px-3 py-1 rounded-full text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-on-dark';
  let colours = '';
  if (variant === 'positive') {
    colours = selected
      ? 'bg-positive text-bg'
      : 'bg-surface border border-positive text-positive';
  } else if (variant === 'negative') {
    colours = selected
      ? 'bg-negative-on-dark text-bg'
      : 'bg-surface border border-negative-on-dark text-negative-on-dark';
  } else {
    colours = selected
      ? 'bg-brand text-bg'
      : 'bg-surface border border-line-strong text-text hover:border-brand hover:text-brand';
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`${baseClasses} ${colours}`}
    >
      {label}
    </button>
  );
}