import { useState } from 'react';
import { cn } from '@/utils/cn';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectRatio?: string;
}

export function LazyImage({
  src,
  alt,
  className,
  priority = false,
  aspectRatio,
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-secondary/5', className)} style={aspectRatio ? { aspectRatio } : undefined}>
      {!isLoaded ? (
        <div className="absolute inset-0 animate-pulse bg-border-subtle" aria-hidden="true" />
      ) : null}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700',
          isLoaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  );
}
