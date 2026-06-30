import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { authApi } from '@/modules/auth/api/auth.api';
import { tokenStore } from '@/modules/auth/store/token.store';
import { ThemeToggle } from '@/shared/components/ui/theme-toggle';
import { MaterialIcon } from '@/shared/components/ui/material-icon';
import type { CurrentUser } from '@/modules/auth/types/auth.types';

const navItems = [
  { label: 'Sản phẩm', to: '/' },
  { label: 'Danh mục', to: '/products' },
  { label: 'Khuyến mãi', to: '/sale' },
  { label: 'Hỗ trợ', to: '/support' }
];

/**
 * Public-facing layout used for pages anyone can view, logged in or not
 * (home page, product catalogue, product detail). Shows a TechZone-style
 * sticky header with search bar, and a 4-column footer. The header adapts
 * based on whether a user is currently logged in.
 */
export const PublicLayout = () => {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const navigate = useNavigate();
  const isLoggedIn = Boolean(tokenStore.get());

  useEffect(() => {
    if (!isLoggedIn) return;
    authApi.getMe()
      .then((res) => setUser(res.data as CurrentUser))
      .catch(() => tokenStore.clear());
  }, [isLoggedIn]);

  const handleAccountClick = () => navigate(isLoggedIn ? '/profile' : '/login');

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 z-50 h-20 w-full bg-card/90 shadow-sm backdrop-blur-md">
        <nav className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6">
          <Link to="/" className="text-2xl font-bold tracking-tight text-primary">
            TechZone
          </Link>

          <ul className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 lg:flex">
              <MaterialIcon name="search" className="text-base text-muted-foreground" />
              <input
                className="w-48 border-none bg-transparent text-sm focus:outline-none"
                placeholder="Tìm sản phẩm..."
                type="text"
              />
            </div>
            <ThemeToggle />
            <Link to="/cart" aria-label="Giỏ hàng" className="rounded-full p-2 text-muted-foreground transition-transform hover:scale-105 hover:text-primary active:scale-95">
              <MaterialIcon name="shopping_cart" />
            </Link>
            <button
              type="button"
              onClick={handleAccountClick}
              aria-label="Tài khoản"
              className="rounded-full p-2 text-muted-foreground transition-transform hover:scale-105 hover:text-primary active:scale-95"
            >
              <MaterialIcon name="account_circle" />
            </button>
            {isLoggedIn && user && (
              <span className="hidden text-sm font-medium text-muted-foreground lg:inline">
                {user.displayName || user.email.split('@')[0]}
              </span>
            )}
          </div>
        </nav>
      </header>

      <main className="pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/40">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 py-16 md:grid-cols-4">
          <div className="space-y-4">
            <div className="text-2xl font-bold text-foreground">TechZone</div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Đặt chuẩn mới cho điện tử hiệu năng cao và thiết kế tối giản. Được hàng triệu khách
              hàng tin dùng trên toàn quốc.
            </p>
            <div className="flex gap-4">
              {['public', 'share', 'chat'].map((icon) => (
                <span
                  key={icon}
                  className="cursor-pointer text-muted-foreground transition-colors hover:text-primary"
                >
                  <MaterialIcon name={icon} />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-bold text-primary">Mua sắm</h5>
            <ul className="space-y-2">
              {['Laptop & PC', 'Điện thoại', 'Thiết bị âm thanh', 'Khuyến mãi & Mã giảm giá'].map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-bold text-primary">Hỗ trợ</h5>
            <ul className="space-y-2">
              {['Thông tin vận chuyển', 'Đổi trả hàng', 'Liên hệ hỗ trợ', 'Đăng ký bảo hành'].map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-bold text-primary">Pháp lý</h5>
            <ul className="space-y-2">
              {['Chính sách bảo mật', 'Điều khoản dịch vụ', 'Cài đặt cookie'].map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 border-t border-border/40 px-6 py-4 md:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 TechZone Electronics. All rights reserved.</p>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MaterialIcon name="payments" />
            <MaterialIcon name="credit_card" />
            <MaterialIcon name="account_balance_wallet" />
          </div>
        </div>
      </footer>
    </div>
  );
};
