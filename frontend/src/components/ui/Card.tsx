import { type HTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'luxury';
  hover?: boolean;
}

const variantStyles = {
  default: 'bg-surface border border-border-subtle',
  elevated: 'bg-surface-elevated shadow-md',
  luxury: 'bg-surface shadow-luxury border border-border-subtle',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, children, ...props }, ref) => {
    const classes = cn('overflow-hidden rounded-lg', variantStyles[variant], className);

    if (hover) {
      return (
        <motion.div
          ref={ref}
          whileHover={{ y: -4, transition: { duration: 0.3 } }}
          className={classes}
          role={props.role}
          aria-label={props['aria-label']}
          id={props.id}
          onClick={props.onClick}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pb-0', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}
