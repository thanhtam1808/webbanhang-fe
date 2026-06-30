import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { authApi } from '@/modules/auth/api/auth.api';
import { MaterialIcon } from '@/shared/components/ui/material-icon';
import { ThemeToggle } from '@/shared/components/ui/theme-toggle';
import type { CurrentUser } from '@/modules/auth/types/auth.types';

const navLinks = [
  { icon: 'dashboard', label: 'Tổng quan', to: '/admin', active: true },
  { icon: 'inventory_2', label: 'Sản phẩm', to: '/admin/products' },
  { icon: 'shopping_cart', label: 'Đơn hàng', to: '/admin/orders' },
  { icon: 'group', label: 'Khách hàng', to: '/admin/customers' },
  { icon: 'monitoring', label: 'Phân tích', to: '/admin/analytics' }
];

/**
 * Shell layout for /admin/* pages: fixed sidebar nav + sticky top bar with
 * search, theme toggle, and the logged-in admin's avatar. Wrapped by
 * AdminRoute in App.tsx, so only role === 'admin' users ever render this.
 */
export const AdminLayout = () => {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    authApi.getMe().then((res) => setUser(res.data as CurrentUser)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r border-border bg-card px-2 py-4 md:flex">
        <div className="mb-8 px-4">
          <h1 className="text-xl font-bold text-primary">TechZone</h1>
          <p className="text-xs text-muted-foreground">Admin Dashboard</p>
        </div>
        <nav className="flex-grow space-y-1 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                link.active
                  ? 'flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-2.5 font-bold text-primary shadow-[0_0_15px_-3px_rgba(0,88,190,0.2)] transition-colors'
                  : 'flex items-center gap-3 rounded-lg px-4 py-2.5 text-muted-foreground transition-colors hover:bg-muted'
              }
            >
              <MaterialIcon name={link.icon} />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-1 border-t border-border pt-4">
          <button
            type="button"
            className="mb-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MaterialIcon name="add" />
            Thêm sản phẩm
          </button>
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-muted-foreground transition-colors hover:bg-muted"
          >
            <MaterialIcon name="settings" />
            Cài đặt
          </Link>
          <button
            type="button"
            onClick={() => navigate('/logout')}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left text-muted-foreground transition-colors hover:bg-muted"
          >
            <MaterialIcon name="logout" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main canvas */}
      <div className="min-h-screen md:ml-64">
        {/* Top app bar */}
        <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card/80 px-6 backdrop-blur-md md:left-64">
          <div className="flex w-full max-w-md items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5">
            <MaterialIcon name="search" className="text-muted-foreground" />
            <input
              className="w-full border-none bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
              placeholder="Tìm đơn hàng, sản phẩm, khách hàng..."
              type="text"
            />
          </div>
          <div className="ml-6 flex items-center gap-3">
            <button type="button" className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted">
              <MaterialIcon name="notifications" />
            </button>
            <ThemeToggle />
            <div className="mx-1 h-8 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex size-10 items-center justify-center overflow-hidden rounded-full border border-border bg-muted font-bold text-primary">
                {user?.email?.slice(0, 2).toUpperCase() ?? 'AD'}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-foreground">{user?.displayName || 'Admin Profile'}</p>
                <p className="text-xs leading-none text-muted-foreground">Super User</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1280px] space-y-8 px-6 pb-16 pt-24">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
