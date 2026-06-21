import { motion } from 'framer-motion';
import { Typography } from '@/components/ui';
import { cn } from '@/utils/cn';
import { fadeUp, viewportOnce } from '@/features/home/animations';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={cn('max-w-2xl', alignClass)}
    >
      {label ? (
        <>
          <Typography
            variant="caption"
            className={cn('block tracking-[0.22em]', dark ? 'text-luxury-gold' : 'text-muted')}
          >
            {label}
          </Typography>
          <div
            className={cn(
              'mt-4 h-px',
              align === 'center' ? 'mx-auto' : '',
              dark ? 'w-12 bg-luxury-gold/50' : 'w-10 bg-luxury-gold/40',
            )}
            aria-hidden="true"
          />
        </>
      ) : null}
      <Typography
        variant="h2"
        balance
        className={cn('mt-5 font-display', dark ? 'text-ivory' : undefined)}
      >
        {title}
      </Typography>
      {description ? (
        <Typography
          variant="body-lg"
          className={cn('mt-4 leading-relaxed', dark ? 'text-ivory/70' : 'text-muted')}
        >
          {description}
        </Typography>
      ) : null}
    </motion.div>
  );
}
