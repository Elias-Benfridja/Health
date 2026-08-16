import type { InputHTMLAttributes, ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  error?: string;
}

export function TextField({
  label,
  icon,
  error,
  id,
  className = "",
  ...rest
}: TextFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-on-surface-variant"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3 text-on-surface-variant pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={id}
          className={`w-full h-touch bg-surface-container-low border rounded-lg ${
            icon ? "pl-10" : "pl-4"
          } pr-4 text-on-surface placeholder:text-on-surface-variant/60 outline-none transition-colors focus:ring-1 focus:ring-primary focus:border-primary ${
            error ? "border-error" : "border-input-border"
          } ${className}`}
          {...rest}
        />
      </div>
      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
