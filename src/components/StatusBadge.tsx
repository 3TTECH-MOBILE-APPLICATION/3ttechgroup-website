type StatusBadgeProps = {
  label: string;
  tone?: "brand" | "neutral";
};

export default function StatusBadge({
  label,
  tone = "brand",
}: StatusBadgeProps) {
  const toneClasses =
    tone === "brand"
      ? "border-brand-100 bg-brand-50 text-brand-700"
      : "border-line bg-white text-muted";

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${toneClasses}`}
    >
      {label}
    </span>
  );
}
