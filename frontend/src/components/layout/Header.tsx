import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLockup } from '@/components/brand/BrandLockup';
import { Container } from '@/components/ui';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Collections', href: '/collections' },
  { label: 'Shop', href: '/shop' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrollPosition(40);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isTransparent = isHome && !isScrolled;

  const iconClass = cn(
    'transition-colors duration-300',
    isTransparent ? 'text-ivory/90 hover:text-ivory' : 'text-primary/80 hover:text-primary',
  );

  const linkClass = cn(
    'text-sm tracking-wide transition-colors duration-300',
    isTransparent ? 'text-ivory/85 hover:text-ivory' : 'text-primary/75 hover:text-primary',
  );

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-sticky transition-all duration-500',
        isTransparent
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-border-subtle bg-ivory/95 backdrop-blur-md',
      )}
    >
      <Container>
        <div className="flex h-[70px] items-center justify-between">
          <BrandLockup variant={isTransparent ? 'light' : 'dark'} size="sm" />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3.5 md:gap-4">
            <Link to="/search" className={iconClass} aria-label="Search">
              <SearchIcon />
            </Link>
            <Link to="/account" className={cn(iconClass, 'hidden md:block')} aria-label="Account">
              <AccountIcon />
            </Link>
            <Link to="/wishlist" className={cn(iconClass, 'hidden md:block')} aria-label="Wishlist">
              <HeartIcon />
            </Link>
            <Link to="/cart" className={iconClass} aria-label="Cart">
              <CartIcon />
            </Link>
            <button
              type="button"
              className={cn(iconClass, 'lg:hidden')}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border-subtle bg-ivory lg:hidden"
            aria-label="Mobile navigation"
          >
            <Container className="py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block py-2.5 text-body text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
