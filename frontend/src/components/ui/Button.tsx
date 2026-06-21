import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-ivory hover:bg-secondary',
  secondary: 'bg-secondary text-ivory hover:bg-primary',
  outline: 'border border-primary bg-transparent text-primary hover:bg-primary hover:text-ivory',
  ghost: 'bg-transparent text-primary hover:bg-primary/5',
  gold: 'luxury-gradient text-primary hover:opacity-90',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-body',
  lg: 'h-13 px-8 text-body-lg',
};

type MotionButtonProps = HTMLMotionProps<'button'> & ButtonProps;

export const Button = forwardRef<HTMLButtonElement, MotionButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-wide transition-colors duration-300',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold',
          'disabled:pointer-events-none disabled:opacity-50',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className,
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';
