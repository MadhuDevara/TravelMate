import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { instagramImages } from '@/features/home/data/homeData';
import { Section } from './Section';
import { fadeUp, scaleReveal, staggerContainer, viewportOnce } from '@/features/home/animations';

export function InstagramGallery() {
  return (
    <Section spacing="standard" className="bg-ivory">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mb-14 text-center"
        >
          <Typography variant="caption" className="tracking-[0.22em] text-muted">
            @travelmate
          </Typography>
          <Typography variant="h2" className="mt-3 font-display">
            Travel Inspiration
          </Typography>
          <Typography variant="body" className="mx-auto mt-3 max-w-md text-muted">
            A curated glimpse into the world of modern luxury travel.
          </Typography>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
        >
          {instagramImages.map((src, index) => (
            <motion.div
              key={src}
              variants={scaleReveal}
              className="group relative aspect-[4/5] overflow-hidden bg-primary/5"
            >
              <LazyImage
                src={src}
                alt={`Travel inspiration ${index + 1}`}
                className="h-full w-full transition-transform duration-[800ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-primary/0 transition-all duration-500 group-hover:bg-primary/35" />
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-500 group-hover:translate-y-0">
                <span className="text-[0.65rem] tracking-[0.18em] text-ivory uppercase">
                  @travelmate
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
