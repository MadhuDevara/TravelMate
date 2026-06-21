import { Link } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { Container, Typography } from '@/components/ui';
import { brand } from '@/styles/tokens';

const footerLinks = {
  shop: [
    { label: 'Trolley Bags', href: '/shop/trolley-bags' },
    { label: 'Cabin Bags', href: '/shop/cabin-bags' },
    { label: 'Backpacks', href: '/shop/backpacks' },
    { label: 'Accessories', href: '/shop/accessories' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/careers' },
  ],
  support: [
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Warranty', href: '/warranty' },
    { label: 'FAQ', href: '/faq' },
  ],
};

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/travelmate',
    icon: InstagramIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/travelmate',
    icon: LinkedInIcon,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@travelmate',
    icon: YouTubeIcon,
  },
  {
    label: 'Pinterest',
    href: 'https://pinterest.com/travelmate',
    icon: PinterestIcon,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-primary text-ivory">
      <Container className="py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <Typography variant="body" className="mt-6 max-w-sm leading-relaxed text-ivory/70">
              {brand.tagline} Premium travel luggage and accessories engineered for every mile.
            </Typography>

            <div className="mt-8 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/60 transition-all duration-300 hover:border-luxury-gold hover:text-luxury-gold"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={footerLinks.shop} />
          <FooterColumn title="Company" links={footerLinks.company} />
          <FooterColumn title="Support" links={footerLinks.support} />
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-ivory/10 pt-10 md:flex-row">
          <Typography variant="caption" className="text-ivory/50">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </Typography>
          <div className="flex gap-8">
            <Link
              to="/privacy"
              className="text-caption text-ivory/50 transition-colors duration-300 hover:text-luxury-gold"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-caption text-ivory/50 transition-colors duration-300 hover:text-luxury-gold"
            >
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <Typography variant="caption" className="mb-6 text-luxury-gold">
        {title}
      </Typography>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              to={link.href}
              className="text-body text-ivory/70 transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-12h4v2" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20c.5-2 2-4 2-6.5.5-2 3-3 3-5.5 0-2-1.5-3.5-4-3.5-2.5 0-4 2-4 4.5 0 1.5.5 2.5 1.5 3" />
    </svg>
  );
}
