const badgeStyles: Record<string, string> = {
  "on-sale": "bg-gold-500/20 text-gold-400 border-gold-500/30",
  "sold-out": "bg-error/20 text-error border-error/30",
  cancelled: "bg-surface-600/50 text-cream-200 border-surface-600",
  past: "bg-surface-600/50 text-cream-200 border-surface-600",
  free: "bg-success/20 text-success border-success/30",
  default: "bg-gold-500/20 text-gold-400 border-gold-500/30",
};

export function Badge({
  text,
  variant = "default",
  className = "",
}: {
  text: string;
  variant?: string;
  className?: string;
}) {
  const styles = badgeStyles[variant] || badgeStyles.default;
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wider ${styles} ${className}`}
    >
      {text}
    </span>
  );
}
