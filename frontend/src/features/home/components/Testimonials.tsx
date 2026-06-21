import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { testimonials } from '@/features/home/data/homeData';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { fadeUp, luxuryEase, viewportOnce } from '@/features/home/animations';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const active = testimonials[activeIndex];

  return (
    <Section spacing="standard" className="bg-surface">
      <Container>
        <SectionHeading
          label="Testimonials"
          title="Trusted By Travelers Worldwide"
          description="Join thousands who have elevated their journey with TravelMate."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative mx-auto mt-14 max-w-3xl"
        >
          <div className="border-t border-b border-border-subtle py-12 md:py-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: luxuryEase }}
                className="text-center"
              >
                <Typography variant="body-lg" className="font-display text-xl leading-relaxed text-primary italic md:text-2xl">
                  &ldquo;{active.review}&rdquo;
                </Typography>

                <div className="mt-10 flex flex-col items-center">
                  <div className="mb-4 h-14 w-14 overflow-hidden rounded-full">
                    <LazyImage src={active.image} alt={active.name} className="h-full w-full" />
                  </div>
                  <Typography variant="h4" className="font-display">
                    {active.name}
                  </Typography>
                  <Typography variant="caption" className="mt-1 text-muted normal-case">
                    {active.location}
                  </Typography>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={prev}
              className="flex h-9 w-9 items-center justify-center border border-border text-primary/70 transition-colors duration-300 hover:border-primary hover:text-primary"
              aria-label="Previous testimonial"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-px transition-all duration-300 ${
                    i === activeIndex ? 'w-10 bg-luxury-gold' : 'w-4 bg-border'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-9 w-9 items-center justify-center border border-border text-primary/70 transition-colors duration-300 hover:border-primary hover:text-primary"
              aria-label="Next testimonial"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
