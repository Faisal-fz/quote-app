import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

type FieldProps = { name: string; label: string; error?: string };
type Option = { value: string; label: string };

const CONTROL_STYLE =
  "min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 aria-invalid:border-red-600";

// Label above, message below. The control points to its message with aria-describedby.
function Field({ name, label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function controlProps(name: string, error?: string) {
  return {
    id: name,
    name,
    className: CONTROL_STYLE,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  };
}

export function TextField({
  name,
  label,
  error,
  ...inputProps
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field name={name} label={label} error={error}>
      <input {...controlProps(name, error)} {...inputProps} />
    </Field>
  );
}

export function SelectField({
  name,
  label,
  error,
  emptyLabel,
  options,
  ...selectProps
}: FieldProps & { emptyLabel?: string; options: Option[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field name={name} label={label} error={error}>
      <select {...controlProps(name, error)} {...selectProps}>
        {emptyLabel && <option value="">{emptyLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
