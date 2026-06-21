import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { quickCategories } from '@/features/home/data/quickCategories';
import { fadeUp, staggerContainer, viewportOnce } from '@/features/home/animations';

export function QuickCategoryNav() {
  return (
    <div className="relative z-20 -mt-12 bg-ivory section-padding-compact md:-mt-16">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="flex gap-4 overflow-x-auto pb-1 scrollbar-none md:grid md:grid-cols-4 md:overflow-visible"
        >
          {quickCategories.map((category) => (
            <motion.div key={category.id} variants={fadeUp} className="shrink-0 md:shrink">
              <Link
                to={category.href}
                className="group flex w-[156px] flex-col overflow-hidden bg-surface transition-all duration-500 hover:shadow-luxury md:w-auto"
              >
                <div className="aspect-[5/4] overflow-hidden">
                  <img
                    src={category.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="editorial-image h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-border-subtle px-4 py-3.5">
                  <span className="font-body text-[0.7rem] font-medium tracking-[0.14em] text-primary uppercase transition-colors group-hover:text-luxury-gold-dark">
                    {category.label}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </div>
  );
}
