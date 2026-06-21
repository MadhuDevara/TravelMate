import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { craftsmanshipImage } from '@/features/home/data/homeData';
import { slideInLeft, slideInRight, viewportOnce } from '@/features/home/animations';

export function CraftsmanshipStory() {
  return (
    <section className="overflow-hidden bg-primary">
      <div className="grid min-h-[640px] lg:min-h-[720px] lg:grid-cols-[58fr_42fr]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInLeft}
          className="luxury-image-frame relative min-h-[360px] lg:min-h-full"
        >
          <LazyImage
            src={craftsmanshipImage}
            alt="TravelMate craftsmanship and premium materials"
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/40 lg:to-primary/70" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInRight}
          className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16 lg:py-24 xl:px-20"
        >
          <Typography variant="caption" className="tracking-[0.28em] text-luxury-gold">
            Our Craft
          </Typography>
          <Typography variant="h1" className="mt-5 font-display text-ivory lg:text-[2.75rem]" balance>
            Built For Every Journey
          </Typography>
          <div className="mt-6 h-px w-12 bg-luxury-gold/60" aria-hidden="true" />
          <Typography variant="body-lg" className="mt-8 leading-relaxed text-ivory/75">
            At TravelMate, craftsmanship isn&apos;t a feature — it&apos;s the foundation. Each piece
            begins with premium materials sourced from the world&apos;s finest suppliers.
          </Typography>
          <Typography variant="body" className="mt-5 leading-relaxed text-ivory/55">
            Aircraft-grade aluminum. Japanese polycarbonate. European full-grain leather. Our engineers
            obsess over every hinge, wheel, and zipper — creating luggage that performs flawlessly
            across continents and decades.
          </Typography>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/about">
              <Button variant="gold" size="lg" className="min-w-[200px]">
                Discover Our Story
              </Button>
            </Link>
            <Link to="/shop">
              <Button
                variant="outline"
                size="lg"
                className="min-w-[200px] border-ivory/25 text-ivory hover:border-ivory hover:bg-ivory hover:text-primary"
              >
                Shop Craftsmanship
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
