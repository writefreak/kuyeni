interface StatCardProps {
  label: string;
  value: string;
  supportingText: string;
}

export default function StatCard({
  label,
  value,
  supportingText,
}: StatCardProps) {
  return (
    <div className="rounded-3xl bg-surface border border-border p-5 sm:p-6 flex flex-col justify-between gap-2">
      <span className="text-sm font-medium text-text-secondary">{label}</span>
      <span className="text-base md:text-xl  font-bold tracking-tight text-text-primary font-heading">
        {value}
      </span>
      {/* <span className="text-xs text-text-muted">{supportingText}</span> */}
    </div>
  );
}
