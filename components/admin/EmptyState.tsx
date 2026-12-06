import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-3xl bg-surface border border-border p-8 sm:p-12 text-center flex flex-col items-center justify-center gap-3">
      <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
      <p className="text-sm text-text-secondary max-w-md">{description}</p>
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  );
}
