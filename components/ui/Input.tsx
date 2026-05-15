import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Theme = 'light' | 'dark'

interface FieldProps {
  label: string
  error?: string
  theme?: Theme
  required?: boolean
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldProps {}
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldProps {
  options: readonly string[] | string[]
  placeholder?: string
}
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldProps {}

const baseInput = (theme: Theme) =>
  cn(
    'w-full rounded-lg border text-sm font-medium transition-colors duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-1',
    theme === 'light'
      ? 'bg-white border-light-border text-navy-deep placeholder-brand-muted focus:border-navy-mid focus:ring-navy-mid/20 focus:ring-offset-white'
      : 'bg-navy-light/30 border-navy-light text-off-white placeholder-brand-slate focus:border-brand-muted focus:ring-brand-muted/20 focus:ring-offset-navy-mid'
  )

const labelClass = (theme: Theme) =>
  cn(
    'block text-xs font-semibold mb-1.5',
    theme === 'light' ? 'text-navy-mid' : 'text-brand-muted'
  )

const errorClass = 'text-xs mt-1 text-red-400'

export const FormInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, theme = 'light', required, className, ...props }, ref) => (
    <div>
      <label className={labelClass(theme)}>
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        ref={ref}
        className={cn(baseInput(theme), 'h-11 px-4', className)}
        aria-invalid={!!error}
        {...props}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  )
)
FormInput.displayName = 'FormInput'

export const FormSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, theme = 'light', required, options, placeholder, className, ...props }, ref) => (
    <div>
      <label className={labelClass(theme)}>
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <select
        ref={ref}
        className={cn(baseInput(theme), 'h-11 px-4 cursor-pointer appearance-none', className)}
        aria-invalid={!!error}
        {...props}
      >
        {placeholder && (
          <option value="" className={theme === 'light' ? 'bg-white text-black' : 'bg-slate-900 text-white'}>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt} value={opt} className={theme === 'light' ? 'bg-white text-black' : 'bg-slate-900 text-white'}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className={errorClass}>{error}</p>}
    </div>
  )
)
FormSelect.displayName = 'FormSelect'

export const FormTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, theme = 'light', required, className, ...props }, ref) => (
    <div>
      <label className={labelClass(theme)}>
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <textarea
        ref={ref}
        rows={4}
        className={cn(baseInput(theme), 'px-4 py-3 resize-none', className)}
        aria-invalid={!!error}
        {...props}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  )
)
FormTextarea.displayName = 'FormTextarea'
