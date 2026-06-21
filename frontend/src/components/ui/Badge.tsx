import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'default' | 'gold' | 'success' | 'error' | 'outline';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-secondary text-ivory',
  gold: 'bg-luxury-gold/15 text-luxury-gold-dark',
  success: 'bg-success/10 text-success',
  error: 'bg-error/10 text-error',
  outline: 'border border-border text-muted bg-transparent',
};

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-caption font-medium tracking-wider uppercase',
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
