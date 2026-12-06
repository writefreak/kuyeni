import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  action,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
          {title}
        </h1>
        <p className="text-xs md:text-sm text-text-secondary max-w-2xl">
          {description}
        </p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
