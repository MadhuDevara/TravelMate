import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button, Typography } from '@/components/ui';
import { BrandLockup } from '@/components/brand/BrandLockup';
import { brand } from '@/styles/tokens';
import { heroImage } from '@/features/home/data/homeData';
import { luxuryEase } from '@/features/home/animations';

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={ref}
      className="relative h-[60vh] min-h-[480px] overflow-hidden bg-primary md:h-[65vh] md:min-h-[520px] lg:h-[70vh] lg:min-h-[580px]"
    >
      {/* Mobile / tablet */}
      <div className="absolute inset-0 lg:hidden">
        <motion.img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="editorial-image h-full w-full scale-105 object-[center_30%]"
          style={{ y: imageY }}
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/85 to-primary/60" />
      </div>

      {/* Desktop — 45% content / 55% image with luxury gap */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px]">
        <div className="flex w-full flex-col justify-center px-6 py-8 md:px-10 lg:w-[45%] lg:px-16 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxuryEase }}
          >
            <BrandLockup variant="light" size="lg" className="mb-8 lg:mb-10" />

            <Typography
              variant="caption"
              className="mb-4 tracking-[0.28em] text-luxury-gold"
            >
              Premium Travel Luggage
            </Typography>

            <h1 className="font-display text-[1.75rem] leading-[1.12] text-ivory sm:text-4xl lg:text-[2.75rem]">
              {brand.tagline}
            </h1>

            <Typography variant="body-lg" className="mt-4 max-w-md leading-relaxed text-ivory/72 lg:mt-5">
              Luxury luggage engineered for modern travelers who value craftsmanship,
              functionality, and timeless design.
            </Typography>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: luxuryEase, delay: 0.2 }}
              className="mt-6 flex flex-wrap gap-3 lg:mt-8"
            >
              <Link to="/shop">
                <Button variant="gold" size="md" className="md:h-11 md:min-w-[160px] md:px-7">
                  Shop Collection
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="md"
                  className="border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-primary md:h-11 md:min-w-[160px] md:px-7"
                >
                  Explore Story
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Image column — inset frame, not flush */}
        <div className="relative hidden lg:flex lg:w-[55%] lg:items-center lg:py-10 lg:pr-12 xl:pr-16">
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: luxuryEase, delay: 0.15 }}
            className="luxury-image-frame relative h-[88%] w-full overflow-hidden"
            style={{ y: imageY }}
          >
            <img
              src={heroImage}
              alt="Premium TravelMate luggage"
              className="editorial-image h-full w-full scale-105 object-[center_25%]"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-primary/10 to-primary/50" />
            <div className="absolute inset-0 bg-primary/15 mix-blend-multiply" />
          </motion.div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-20 bg-gradient-to-t from-ivory via-ivory/75 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
