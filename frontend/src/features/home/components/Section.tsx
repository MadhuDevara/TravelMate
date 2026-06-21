import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type SectionSpacing = 'sm' | 'standard' | 'lg' | 'none';

interface SectionProps {
  children: ReactNode;
  spacing?: SectionSpacing;
  className?: string;
  id?: string;
}

const spacingMap: Record<SectionSpacing, string> = {
  none: '',
  sm: 'section-space-sm',
  standard: 'section-space',
  lg: 'section-space-lg',
};

export function Section({ children, spacing = 'standard', className, id }: SectionProps) {
  return (
    <section id={id} className={cn(spacingMap[spacing], className)}>
      {children}
    </section>
  );
}
