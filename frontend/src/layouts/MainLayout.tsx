import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/utils/cn';

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={cn('flex-1', !isHome && 'pt-[70px]')}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
