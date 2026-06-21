import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { collections } from '@/features/home/data/homeData';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { scaleReveal, staggerContainer, viewportOnce } from '@/features/home/animations';

export function FeaturedCollections() {
  return (
    <Section spacing="standard" className="bg-ivory">
      <Container>
        <SectionHeading
          label="Collections"
          title="Curated For Every Journey"
          description="Explore our signature collections — each designed for a distinct way of traveling."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {collections.map((collection, index) => (
            <motion.div key={collection.id} variants={scaleReveal} className="h-full">
              <Link
                to={collection.href}
                className="group relative flex h-[380px] overflow-hidden bg-primary sm:h-[400px] lg:h-[440px]"
              >
                <LazyImage
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 h-full w-full transition-transform duration-[800ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-primary/5 transition-all duration-500 group-hover:from-primary/95" />

                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <span className="text-[0.65rem] tracking-[0.2em] text-luxury-gold uppercase">
                    0{index + 1}
                  </span>
                  <Typography
                    variant="h3"
                    className="mt-2 font-display text-ivory transition-transform duration-500 group-hover:translate-x-1"
                  >
                    {collection.title}
                  </Typography>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-luxury-gold/0 pb-0.5 text-[0.65rem] tracking-[0.18em] text-ivory/80 uppercase transition-all duration-300 group-hover:border-luxury-gold/60 group-hover:text-luxury-gold">
                    Explore Collection
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
