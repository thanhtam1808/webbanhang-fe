import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '@/modules/auth/api/auth.api';
import { tokenStore } from '@/modules/auth/store/token.store';
import { AvatarUpload } from '@/modules/profile/components/AvatarUpload';
import { ProfileEditForm } from '@/modules/profile/components/ProfileEditForm';
import { MaterialIcon } from '@/shared/components/ui/material-icon';
import { mockOrders, statusLabel, statusClass } from '../data/mockOrders';
import type { CurrentUser } from '@/modules/auth/types/auth.types';

type ProfileUser = CurrentUser & {
  displayName?: string;
  bio?: string;
  phone?: string;
  avatarUrl?: string;
};

const formatPrice = (value: number) => value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

const sidebarLinks = [
  { icon: 'person', label: 'Thông tin tài khoản', active: true },
  { icon: 'history', label: 'Lịch sử đơn hàng', active: false },
  { icon: 'favorite', label: 'Sản phẩm yêu thích', active: false },
  { icon: 'settings', label: 'Cài đặt', active: false }
];

export const ProfilePage = () => {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await authApi.getMe();
      setUser(res.data as ProfileUser);
    } catch {
      tokenStore.clear();
      navigate('/logout');
    }
  };

  useEffect(() => {
    void fetchUser();
  }, []);

  const initials = user?.email?.slice(0, 2).toUpperCase() ?? '??';
  const totalSpent = mockOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full shrink-0 md:w-72">
        <div className="sticky top-24 flex flex-col gap-1 rounded-xl border border-border/30 bg-card p-3">
          <div className="mb-1 border-b border-border px-3 py-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Menu Tài Khoản
            </h2>
          </div>
          {sidebarLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              className={
                link.active
                  ? 'flex items-center gap-3 rounded-lg border-l-4 border-primary bg-primary/10 p-3 text-sm font-medium text-primary transition-all'
                  : 'flex items-center gap-3 rounded-lg p-3 text-sm text-muted-foreground transition-all hover:text-primary'
              }
            >
              <MaterialIcon name={link.icon} filled={link.active} />
              {link.label}
            </button>
          ))}
          <div className="mt-6 border-t border-border pt-3">
            <button
              type="button"
              onClick={() => navigate('/logout')}
              className="flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm text-destructive transition-all hover:bg-destructive/10"
            >
              <MaterialIcon name="logout" />
              Đăng xuất
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <section className="flex flex-grow flex-col gap-6">
        {/* Hero header */}
        <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-xl border border-border/30 bg-card p-8 sm:flex-row">
          <div className="absolute right-0 top-0 size-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
          <div className="relative">
            <AvatarUpload
              currentAvatarUrl={user?.avatarUrl}
              userInitials={initials}
              onUploadSuccess={(newUrl) => setUser((prev) => (prev ? { ...prev, avatarUrl: newUrl } : prev))}
            />
          </div>
          <div className="flex-grow text-center sm:text-left">
            <h1 className="mb-1 text-2xl font-bold text-foreground sm:text-3xl">
              {user?.displayName || 'Người dùng mới'}
            </h1>
            <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground sm:justify-start">
              <MaterialIcon name="verified" filled className="text-primary" />
              {user?.email ?? '—'}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                Tech Enthusiast
              </span>
              {user?.isEmailVerified ? (
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Email đã xác thực
                </span>
              ) : (
                <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
                  Chưa xác thực email
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-110 active:scale-95"
          >
            Chỉnh sửa hồ sơ
          </button>
        </div>

        {editing && user && (
          <div className="rounded-xl border border-border/30 bg-card p-8">
            <h2 className="mb-6 text-lg font-semibold text-foreground">Chỉnh sửa hồ sơ</h2>
            <ProfileEditForm
              defaultValues={{
                displayName: user.displayName ?? '',
                bio: user.bio ?? '',
                phone: user.phone ?? ''
              }}
              onSuccess={() => {
                void fetchUser();
                setEditing(false);
              }}
            />
          </div>
        )}

        {/* Metrics Grid — mock data until an Order module exists */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-1 rounded-xl border border-border/30 bg-card p-6">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Tổng chi tiêu</span>
            <span className="text-2xl font-bold text-foreground">{formatPrice(totalSpent)}</span>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-border/30 bg-card p-6">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Đơn hàng đang xử lý</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">
                {mockOrders.filter((o) => o.status !== 'delivered').length}
              </span>
              <span className="font-bold text-primary">đơn</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-border/30 bg-card p-6">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Điểm thành viên</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">4,210</span>
              <span className="font-bold text-accent">Hạng Vàng</span>
            </div>
          </div>
        </div>

        {/* Recent Orders — mock data */}
        <div className="overflow-hidden rounded-xl border border-border/30 bg-card">
          <div className="flex items-center justify-between border-b border-border p-6">
            <h3 className="text-lg font-semibold text-foreground">Đơn hàng gần đây</h3>
            <button type="button" className="text-sm font-medium text-primary hover:underline">
              Xem tất cả
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted/40">
                <tr>
                  {['Mã đơn', 'Sản phẩm', 'Ngày đặt', 'Trạng thái', 'Tổng tiền'].map((h) => (
                    <th key={h} className="border-b border-border px-6 py-3 text-xs font-medium text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockOrders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-muted/30">
                    <td className="px-6 py-3 font-mono text-sm text-muted-foreground">{order.id}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <img src={order.imageUrl} alt={order.productName} className="size-10 rounded bg-muted object-cover" />
                        <span className="text-sm text-foreground">{order.productName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-muted-foreground">{order.date}</td>
                    <td className="px-6 py-3">
                      <span className={`rounded-full border px-3 py-1 text-xs font-bold ${statusClass[order.status]}`}>
                        {statusLabel[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm font-semibold text-foreground">{formatPrice(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security & Payment — static placeholder content */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-xl border border-border/30 bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-primary/10 p-2">
                <MaterialIcon name="shield" className="text-primary" />
              </span>
              <h4 className="text-lg font-semibold text-foreground">Bảo mật</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Xác thực 2 lớp qua email hiện đang <span className="font-semibold text-emerald-600">được kích hoạt</span>{' '}
              cho mọi lượt đăng nhập và đăng ký.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-border/30 bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-primary/10 p-2">
                <MaterialIcon name="credit_card" className="text-primary" />
              </span>
              <h4 className="text-lg font-semibold text-foreground">Phương thức thanh toán</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Chức năng quản lý thanh toán sẽ được bổ sung khi module Đơn hàng hoàn tất.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
