export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent ${className}`}
    />
  );
}
