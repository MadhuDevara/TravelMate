import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="text-caption font-medium tracking-wider text-muted uppercase">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 w-full rounded-md border border-border bg-surface px-4 text-body text-primary',
            'placeholder:text-muted/60',
            'transition-colors duration-300',
            'focus:border-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold/30',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-error focus:border-error focus:ring-error/30',
            className,
          )}
          {...props}
        />
        {error ? <p className="text-caption text-error">{error}</p> : null}
        {hint && !error ? <p className="text-caption text-muted">{hint}</p> : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
