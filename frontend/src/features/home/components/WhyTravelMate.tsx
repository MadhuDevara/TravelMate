import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { whyFeatures } from '@/features/home/data/homeData';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { fadeUp, staggerContainer, viewportOnce } from '@/features/home/animations';

const iconMap = {
  materials: MaterialsIcon,
  warranty: WarrantyIcon,
  airport: AirportIcon,
  support: SupportIcon,
} as const;

export function WhyTravelMate() {
  return (
    <Section spacing="standard" className="bg-ivory">
      <Container>
        <SectionHeading
          label="Why TravelMate"
          title="Engineered For Excellence"
          description="Every detail considered. Every mile perfected."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {whyFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="group relative border-t border-primary/10 pt-8"
              >
                <span className="font-display text-4xl text-primary/8 transition-colors duration-500 group-hover:text-luxury-gold/20">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="mt-6 mb-5 text-luxury-gold transition-transform duration-500 group-hover:-translate-y-0.5">
                  <Icon />
                </div>
                <Typography variant="h4" className="mb-4 font-display text-xl">
                  {feature.title}
                </Typography>
                <Typography variant="body" className="text-sm leading-relaxed text-muted">
                  {feature.description}
                </Typography>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}

function MaterialsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

function WarrantyIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function AirportIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}
