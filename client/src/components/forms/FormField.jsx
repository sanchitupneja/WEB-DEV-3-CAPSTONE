import { AlertCircle } from 'lucide-react'

export default function FormField({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
  optional,
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className="label">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
          {optional && <span className="ml-1 font-normal text-slate-400">(optional)</span>}
        </label>
      )}
      {children}
      {error && (
        <p className="error-text" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
      {!error && hint && <p className="help-text">{hint}</p>}
    </div>
  )
}
