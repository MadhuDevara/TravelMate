import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Container, Typography } from '@/components/ui';
import { BrandLockup } from '@/components/brand/BrandLockup';
import { fadeUp, viewportOnce } from '@/features/home/animations';

export function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="section-space-lg relative overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-luxury-gold)_0%,_transparent_55%)] opacity-[0.07]" />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-3xl border border-ivory/10 bg-primary/50 px-8 py-14 text-center backdrop-blur-sm md:px-16 md:py-20"
        >
          <div className="mb-8 flex justify-center">
            <BrandLockup variant="light" size="sm" />
          </div>

          <Typography variant="caption" className="tracking-[0.24em] text-luxury-gold">
            Newsletter
          </Typography>
          <Typography variant="h2" className="mt-4 font-display text-ivory lg:text-4xl" balance>
            Join The TravelMate Journey
          </Typography>
          <Typography variant="body-lg" className="mx-auto mt-5 max-w-lg leading-relaxed text-ivory/65">
            Receive travel inspiration, packing guides, exclusive launches, and member-only offers.
          </Typography>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10"
            >
              <Typography variant="body-lg" className="text-luxury-gold">
                Welcome aboard. Your journey begins now.
              </Typography>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row sm:items-stretch"
            >
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 flex-1 border border-ivory/20 bg-ivory/5 px-5 text-body text-ivory placeholder:text-ivory/35 focus:border-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold/25"
              />
              <Button type="submit" variant="gold" size="lg" className="shrink-0 px-8">
                Subscribe
              </Button>
            </form>
          )}

          <Typography variant="caption" className="mt-6 text-ivory/35 normal-case">
            No spam. Unsubscribe anytime.
          </Typography>
        </motion.div>
      </Container>
    </section>
  );
}
