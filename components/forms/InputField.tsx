import type { UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
  label: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: string;
  min?: number;
  step?: number;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
}

export default function InputField({
  label,
  type = "text",
  placeholder,
  registration,
  error,
  min,
  step,
  disabled = false,
  required = false,
  autoComplete,
}: InputFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={registration.name}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={registration.name}
        type={type}
        placeholder={placeholder}
        min={min}
        step={step}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        {...registration}
        className={`h-12 w-full rounded-lg border px-4 text-sm outline-none transition
          placeholder:text-slate-400
          focus:ring-2
          disabled:cursor-not-allowed disabled:bg-slate-100
          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
          }`}
      />

      {error && (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
