export function Badge({ label, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-light-green text-brand-green',
    amber: 'bg-amber/10 text-amber',
    high: 'bg-red-100 text-red-700',
    medium: 'bg-amber/15 text-amber',
    low: 'bg-green-100 text-green-700',
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${variants[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
