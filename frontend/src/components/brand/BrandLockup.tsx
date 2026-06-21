import { Link } from 'react-router-dom';
import { brand } from '@/styles/tokens';
import { cn } from '@/utils/cn';

interface BrandLockupProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showTagline?: boolean;
}

const sizeStyles = {
  sm: {
    name: 'text-lg tracking-[0.2em]',
    rule: 'w-8',
    tagline: 'text-[0.65rem] tracking-[0.15em]',
  },
  md: {
    name: 'text-xl md:text-2xl tracking-[0.22em]',
    rule: 'w-10',
    tagline: 'text-caption tracking-[0.18em]',
  },
  lg: {
    name: 'text-2xl md:text-3xl tracking-[0.24em]',
    rule: 'w-12',
    tagline: 'text-sm tracking-[0.2em]',
  },
};

export function BrandLockup({
  variant = 'dark',
  size = 'md',
  className,
  showTagline = false,
}: BrandLockupProps) {
  const styles = sizeStyles[size];
  const isLight = variant === 'light';

  return (
    <Link to="/" className={cn('inline-flex flex-col', className)} aria-label={`${brand.name} — Home`}>
      <span
        className={cn(
          'font-display uppercase',
          styles.name,
          isLight ? 'text-ivory' : 'text-primary',
        )}
      >
        {brand.name}
      </span>
      <span
        className={cn('mt-2 h-px', styles.rule, isLight ? 'bg-luxury-gold' : 'bg-luxury-gold/80')}
        aria-hidden="true"
      />
      {showTagline ? (
        <span
          className={cn(
            'mt-2 font-body uppercase',
            styles.tagline,
            isLight ? 'text-ivory/50' : 'text-muted',
          )}
        >
          {brand.tagline}
        </span>
      ) : null}
    </Link>
  );
}
