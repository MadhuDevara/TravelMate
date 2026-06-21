import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { bestSellers } from '@/features/home/data/homeData';
import { formatCurrency } from '@/utils/cn';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { fadeUp, staggerContainer, viewportOnce } from '@/features/home/animations';

export function BestSellers() {
  const [wishlisted, setWishlisted] = useState<Set<string>>(new Set());

  const toggleWishlist = (id: string) => {
    setWishlisted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <Section spacing="standard" className="bg-surface">
      <Container>
        <SectionHeading
          label="Best Sellers"
          title="Most Loved By Travelers"
          description="Our most sought-after pieces — refined, reliable, and ready for the road."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
        >
          {bestSellers.map((product) => (
            <motion.article key={product.id} variants={fadeUp} className="group">
              <div className="relative overflow-hidden bg-ivory-dark/30">
                <Link to={product.href} className="block">
                  <div className="aspect-[3/4] overflow-hidden">
                    <LazyImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full transition-transform duration-[800ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-end justify-center bg-primary/0 pb-6 transition-all duration-500 group-hover:bg-primary/20">
                    <span className="translate-y-4 text-[0.65rem] tracking-[0.2em] text-ivory uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View Product
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface/95 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-surface"
                  aria-label={wishlisted.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <HeartIcon filled={wishlisted.has(product.id)} />
                </button>
              </div>

              <div className="mt-6 space-y-2">
                <Link to={product.href}>
                  <Typography
                    variant="h4"
                    className="font-display text-lg transition-colors duration-300 group-hover:text-luxury-gold-dark"
                  >
                    {product.name}
                  </Typography>
                </Link>
                <Typography variant="body" className="line-clamp-2 text-sm leading-relaxed text-muted">
                  {product.description}
                </Typography>
                <div className="flex items-baseline justify-between pt-2">
                  <Typography variant="body-lg" className="font-medium tracking-wide">
                    {formatCurrency(product.price)}
                  </Typography>
                  <span className="text-[0.65rem] tracking-[0.12em] text-muted uppercase">In Stock</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-16 text-center"
        >
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 border-b border-primary/20 pb-1 text-sm tracking-[0.12em] text-primary uppercase transition-colors duration-300 hover:border-luxury-gold hover:text-luxury-gold-dark"
          >
            View All Products
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </Container>
    </Section>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      className={filled ? 'text-luxury-gold' : 'text-primary/70'}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
