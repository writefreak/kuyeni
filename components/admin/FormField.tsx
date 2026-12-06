import type { InputHTMLAttributes, ReactNode } from "react";

interface FormFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix"
> {
  id: string;
  label: string;
  hint?: string;
  prefix?: ReactNode;
}

export default function FormField({
  id,
  label,
  hint,
  prefix,
  className = "",
  ...props
}: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-text-primary"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {prefix ? (
          <span className="pointer-events-none absolute left-3.5 text-sm font-semibold text-text-secondary">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          className={`w-full rounded-2xl border border-border bg-bg-primary text-sm text-text-primary placeholder:text-text-muted py-2.5 transition-colors focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20 ${prefix ? "pl-8 pr-3.5" : "px-3.5"} ${className}`}
          {...props}
        />
      </div>

      {hint ? <p className="text-xs text-text-muted">{hint}</p> : null}
    </div>
  );
}
