import { Link } from 'react-router-dom';
import { brand } from '@/styles/tokens';
import { cn } from '@/utils/cn';

interface LogoProps {
  variant?: 'default' | 'light';
  size?: 'default' | 'compact';
  className?: string;
}

export function Logo({ variant = 'default', size = 'default', className }: LogoProps) {
  return (
    <Link to="/" className={className} aria-label={`${brand.name} — Home`}>
      <span
        className={cn(
          'font-display tracking-[0.18em]',
          size === 'compact' ? 'text-lg md:text-xl' : 'text-xl md:text-2xl',
          variant === 'light' ? 'text-ivory' : 'text-primary',
        )}
      >
        {brand.name}
      </span>
    </Link>
  );
}
