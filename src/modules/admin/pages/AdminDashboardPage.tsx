import { MaterialIcon } from '@/shared/components/ui/material-icon';
import {
  mockMetrics,
  mockSalesTrend,
  mockTopProducts,
  mockAdminOrders,
  orderStatusLabel,
  orderStatusClass
} from '../data/mockDashboard';

const formatPrice = (value: number) => value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
const weekdays = ['Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7', 'CN'];

/**
 * Admin Dashboard ("Tổng quan"). Entirely backed by mock data
 * (`mockDashboard.ts`) since no Order/Product API exists yet — wire up
 * real endpoints once those modules are built on the backend.
 */
export const AdminDashboardPage = () => {
  return (
    <>
      {/* Welcome header */}
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Tổng Quan Bảng Điều Khiển</h2>
          <p className="max-w-2xl text-muted-foreground">Theo dõi hiệu suất thời gian thực của hệ sinh thái TechZone.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
            Xuất CSV
          </button>
          <button type="button" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_15px_-3px_rgba(0,88,190,0.2)] transition-all hover:opacity-90">
            Tải báo cáo
          </button>
        </div>
      </section>

      {/* Metric Bento Grid — mock data */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-border/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="mb-4 flex items-start justify-between">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <MaterialIcon name="payments" />
            </div>
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-600">
              <MaterialIcon name="trending_up" className="text-[14px]" />
              {mockMetrics.revenueTrend}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">Doanh thu tháng này</p>
          <h3 className="text-3xl font-bold text-foreground">{formatPrice(mockMetrics.monthlyRevenue)}</h3>
        </div>

        <div className="rounded-xl border border-border/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="mb-4 flex items-start justify-between">
            <div className="rounded-lg bg-secondary/10 p-2 text-secondary">
              <MaterialIcon name="shopping_basket" />
            </div>
            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
              <MaterialIcon name="update" className="text-[14px]" />
              Đang xử lý
            </span>
          </div>
          <p className="text-sm text-muted-foreground">Đơn hàng đang xử lý</p>
          <h3 className="text-3xl font-bold text-foreground">{mockMetrics.activeOrders}</h3>
        </div>

        <div className="rounded-xl border border-border/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="mb-4 flex items-start justify-between">
            <div className="rounded-lg bg-accent/10 p-2 text-accent">
              <MaterialIcon name="person_add" />
            </div>
            <span className="rounded-full bg-accent/10 px-2 py-1 text-xs font-medium text-accent">Mới</span>
          </div>
          <p className="text-sm text-muted-foreground">Khách hàng mới</p>
          <h3 className="text-3xl font-bold text-foreground">{mockMetrics.newCustomers}</h3>
        </div>
      </section>

      {/* Charts & Lists */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sales Trend — fake bar chart */}
        <div className="rounded-xl border border-border/10 bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-8 flex items-center justify-between">
            <h4 className="text-lg font-semibold text-foreground">Xu Hướng Doanh Số</h4>
            <select className="rounded-lg border-none bg-muted px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
              <option>7 ngày qua</option>
              <option>30 ngày qua</option>
              <option>Quý này</option>
            </select>
          </div>
          <div className="relative flex h-64 items-end gap-2 rounded-lg bg-muted/40 px-4">
            {mockSalesTrend.map((height, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-primary transition-all"
                style={{ height: `${height}%`, opacity: 0.3 + (i / mockSalesTrend.length) * 0.7 }}
              />
            ))}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-1/4 h-px w-full bg-border/30" />
              <div className="absolute top-2/4 h-px w-full bg-border/30" />
              <div className="absolute top-3/4 h-px w-full bg-border/30" />
            </div>
          </div>
          <div className="mt-4 flex justify-between px-4 text-xs text-muted-foreground">
            {weekdays.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="flex flex-col rounded-xl border border-border/10 bg-card p-6 shadow-sm">
          <h4 className="mb-6 text-lg font-semibold text-foreground">Sản Phẩm Bán Chạy</h4>
          <div className="flex-grow space-y-4">
            {mockTopProducts.map((p) => (
              <div key={p.name} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted">
                <img src={p.imageUrl} alt={p.name} className="size-12 rounded bg-muted object-cover" />
                <div className="flex-grow">
                  <p className="font-bold text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.sales.toLocaleString('vi-VN')} đã bán</p>
                </div>
                <p className="font-bold text-primary">{formatPrice(p.price)}</p>
              </div>
            ))}
          </div>
          <button type="button" className="mt-6 w-full text-center text-sm font-bold text-primary hover:underline">
            Xem kho hàng
          </button>
        </div>
      </section>

      {/* Recent Orders Table */}
      <section className="overflow-hidden rounded-xl border border-border/10 bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border/10 p-6">
          <h4 className="text-lg font-semibold text-foreground">Đơn Hàng Gần Đây</h4>
          <button type="button" className="flex items-center gap-1 text-sm font-bold text-primary hover:underline">
            Xem tất cả
            <MaterialIcon name="chevron_right" className="text-[18px]" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-muted/50 text-[12px] uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3">Mã đơn</th>
                <th className="px-6 py-3">Khách hàng</th>
                <th className="px-6 py-3">Ngày</th>
                <th className="px-6 py-3">Trạng thái</th>
                <th className="px-6 py-3 text-right">Số tiền</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10">
              {mockAdminOrders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-muted/30">
                  <td className="px-6 py-3 font-mono text-sm text-primary">{order.id}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded-full bg-muted text-[12px] font-bold text-foreground">
                        {order.initials}
                      </div>
                      <span className="font-medium text-foreground">{order.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{order.date}</td>
                  <td className="px-6 py-3">
                    <span className={`rounded-full px-2 py-1 text-[12px] font-bold ${orderStatusClass[order.status]}`}>
                      {orderStatusLabel[order.status]}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right font-bold text-foreground">{formatPrice(order.amount)}</td>
                  <td className="px-6 py-3 text-right">
                    <button type="button" className="rounded p-1 transition-colors hover:bg-muted">
                      <MaterialIcon name="more_vert" className="text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};
