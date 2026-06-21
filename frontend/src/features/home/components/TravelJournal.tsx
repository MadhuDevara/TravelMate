import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { LazyImage } from '@/components/ui/LazyImage';
import { journalPosts } from '@/features/home/data/homeData';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { fadeUp, scaleReveal, staggerContainer, viewportOnce } from '@/features/home/animations';

export function TravelJournal() {
  const [featured, ...rest] = journalPosts;

  return (
    <Section spacing="standard" className="bg-surface">
      <Container>
        <SectionHeading
          label="Travel Journal"
          title="Stories From The Road"
          description="Expert guides, packing wisdom, and inspiration for the modern traveler."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Featured article — magazine lead */}
          <motion.article variants={scaleReveal} className="lg:col-span-7">
            <Link to={featured.href} className="group block">
              <div className="luxury-image-frame overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden lg:aspect-[16/9]">
                  <LazyImage
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="mt-8 max-w-xl">
                <Typography variant="caption" className="tracking-[0.22em] text-luxury-gold">
                  {featured.category}
                </Typography>
                <Typography
                  variant="h2"
                  className="mt-3 font-display text-2xl transition-colors duration-300 group-hover:text-luxury-gold-dark lg:text-3xl"
                >
                  {featured.title}
                </Typography>
                <Typography variant="body-lg" className="mt-4 leading-relaxed text-muted">
                  {featured.excerpt}
                </Typography>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-[0.65rem] tracking-[0.18em] text-primary uppercase transition-all duration-300 group-hover:border-luxury-gold group-hover:text-luxury-gold-dark">
                  Read Article
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          </motion.article>

          {/* Secondary articles — editorial stack */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:gap-10 lg:pt-2">
            {rest.map((post) => (
              <motion.article key={post.id} variants={fadeUp}>
                <Link to={post.href} className="group flex gap-5">
                  <div className="luxury-image-frame w-[120px] shrink-0 overflow-hidden sm:w-[140px]">
                    <div className="aspect-[4/5] overflow-hidden">
                      <LazyImage
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <Typography variant="caption" className="text-luxury-gold">
                      {post.category}
                    </Typography>
                    <Typography
                      variant="h4"
                      className="mt-2 font-display leading-snug transition-colors group-hover:text-luxury-gold-dark"
                    >
                      {post.title}
                    </Typography>
                    <Typography variant="body" className="mt-2 line-clamp-2 text-sm text-muted">
                      {post.excerpt}
                    </Typography>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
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
