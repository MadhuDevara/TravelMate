import { type HTMLAttributes, createElement } from 'react';
import { cn } from '@/utils/cn';

type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body-lg'
  | 'body'
  | 'caption';

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  balance?: boolean;
}

const variantConfig: Record<
  TypographyVariant,
  { tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'; className: string }
> = {
  display: {
    tag: 'h1',
    className: 'font-display text-display text-primary',
  },
  h1: {
    tag: 'h1',
    className: 'font-display text-h1 text-primary',
  },
  h2: {
    tag: 'h2',
    className: 'font-heading text-h2 text-primary',
  },
  h3: {
    tag: 'h3',
    className: 'font-heading text-h3 text-primary',
  },
  h4: {
    tag: 'h4',
    className: 'font-heading text-h4 text-primary',
  },
  'body-lg': {
    tag: 'p',
    className: 'font-body text-body-lg text-primary',
  },
  body: {
    tag: 'p',
    className: 'font-body text-body text-primary',
  },
  caption: {
    tag: 'span',
    className: 'font-body text-caption text-muted tracking-wider uppercase',
  },
};

export function Typography({
  variant = 'body',
  as,
  balance = false,
  className,
  children,
  ...props
}: TypographyProps) {
  const config = variantConfig[variant];
  const Tag = as ?? config.tag;

  return createElement(
    Tag,
    {
      className: cn(config.className, balance && 'text-balance', className),
      ...props,
    },
    children,
  );
}
