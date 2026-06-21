import {
  HeroSection,
  QuickCategoryNav,
  FeaturedCollections,
  BestSellers,
  WhyTravelMate,
  CraftsmanshipStory,
  TravelJournal,
  Testimonials,
  InstagramGallery,
  NewsletterCTA,
} from '@/features/home/components';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickCategoryNav />
      <FeaturedCollections />
      <BestSellers />
      <WhyTravelMate />
      <CraftsmanshipStory />
      <TravelJournal />
      <Testimonials />
      <InstagramGallery />
      <NewsletterCTA />
    </>
  );
}
