import { Outlet, NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { label: 'Products', href: '/products', icon: '📦' },
  { label: 'Orders', href: '/orders', icon: '🛒' },
  { label: 'Customers', href: '/customers', icon: '👥' },
  { label: 'Inventory', href: '/inventory', icon: '📋' },
  { label: 'Analytics', href: '/analytics', icon: '📈' },
  { label: 'Marketing', href: '/marketing', icon: '📣' },
  { label: 'Settings', href: '/settings', icon: '⚙️' },
];

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-ivory">
      <aside className="fixed inset-y-0 left-0 z-sticky w-64 border-r border-border bg-surface">
        <div className="flex h-16 items-center border-b border-border px-6">
          <span className="font-display text-xl tracking-[0.15em] text-primary">VELARO</span>
          <span className="ml-2 text-caption text-muted">Admin</span>
        </div>
        <nav className="p-4" aria-label="Admin navigation">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-md px-3 py-2.5 text-body transition-colors duration-200',
                      isActive
                        ? 'bg-primary text-ivory'
                        : 'text-primary/70 hover:bg-primary/5 hover:text-primary',
                    )
                  }
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="ml-64 flex flex-1 flex-col">
        <header className="sticky top-0 z-sticky flex h-16 items-center justify-between border-b border-border bg-surface/95 px-8 backdrop-blur-md">
          <h1 className="text-h4 font-medium text-primary">Admin Panel</h1>
          <div className="flex items-center gap-4">
            <span className="text-caption text-muted">Phase 5</span>
          </div>
        </header>
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-4">
      <div className="w-full max-w-md rounded-lg bg-surface p-8 shadow-luxury">
        <div className="mb-8 text-center">
          <span className="font-display text-2xl tracking-[0.2em] text-primary">VELARO</span>
          <p className="mt-2 text-caption text-muted">Admin Portal</p>
        </div>
        <p className="text-center text-body text-muted">
          Secure admin authentication will be implemented in Phase 3.
        </p>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const kpis = [
    { label: 'Revenue', value: '—', change: 'Phase 5' },
    { label: 'Orders', value: '—', change: 'Phase 5' },
    { label: 'Customers', value: '—', change: 'Phase 5' },
    { label: 'Conversion', value: '—', change: 'Phase 5' },
  ];

  return (
    <div>
      <h2 className="text-h2 text-primary">Dashboard</h2>
      <p className="mt-2 text-body text-muted">Welcome to VELARO Admin. KPIs arrive in Phase 5.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-border bg-surface p-6 shadow-sm">
            <p className="text-caption text-muted uppercase">{kpi.label}</p>
            <p className="mt-2 text-h2 text-primary">{kpi.value}</p>
            <p className="mt-1 text-caption text-luxury-gold">{kpi.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div>
      <h2 className="text-h2 text-primary">{title}</h2>
      <p className="mt-2 text-body text-muted">This module will be built in Phase 5.</p>
    </div>
  );
}
