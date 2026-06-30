import { Link } from 'react-router-dom';
import { MaterialIcon } from '@/shared/components/ui/material-icon';
import { mockCategories, mockFeaturedProducts } from '../data/mockProducts';

const formatPrice = (value: number) => value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

export const HomePage = () => {
  return (
    <div>
      {/* Hero Slider */}
      <section className="relative w-full overflow-hidden bg-muted/40 py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
          <div className="z-10 space-y-4">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Hàng mới về
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              Trải nghiệm <br />
              <span className="text-primary">Apex Pro 15</span>
            </h1>
            <p className="max-w-lg text-muted-foreground">
              Hiệu năng vô đối với chip Titan-C mới. Pin trâu cả ngày và màn hình di động tiên tiến nhất thế giới.
            </p>
            <div className="flex gap-3 pt-2">
              <Link
                to="/products"
                className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-95"
              >
                Mua ngay
              </Link>
              <button
                type="button"
                className="rounded-lg border border-border px-6 py-3 text-sm font-bold text-foreground transition-all hover:bg-muted active:scale-95"
              >
                Tìm hiểu thêm
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 animate-pulse rounded-full bg-primary/5 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1592286927505-1def25115481?w=700&q=80"
              alt="Apex Pro 15"
              className="relative h-auto w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
        <div className="mt-10 flex justify-center gap-2">
          <div className="h-1.5 w-8 rounded-full bg-primary" />
          <div className="h-1.5 w-3 rounded-full bg-border" />
          <div className="h-1.5 w-3 rounded-full bg-border" />
        </div>
      </section>

      {/* Bento Category Grid */}
      <section className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Danh Mục Nổi Bật</h2>
            <p className="text-muted-foreground">Tìm phụ kiện hoàn hảo cho nhu cầu của bạn.</p>
          </div>
        </div>

        <div className="grid h-[600px] grid-cols-1 gap-6 md:h-[500px] md:grid-cols-4">
          {mockCategories.map((category) => (
            <Link
              key={category.id}
              to="/products"
              className={`group relative cursor-pointer overflow-hidden rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                category.span === 'large'
                  ? 'md:col-span-2 md:row-span-2'
                  : category.span === 'wide'
                    ? 'md:col-span-2'
                    : ''
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${category.imageUrl}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
                {category.description && <p className="text-sm text-white/80">{category.description}</p>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-foreground">Hàng Mới Về</h2>
            <Link to="/products" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Xem tất cả
              <MaterialIcon name="arrow_forward" className="text-base" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mockFeaturedProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden bg-muted p-4">
                  {product.badge && (
                    <span className="absolute left-4 top-4 z-10 rounded bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1 p-4">
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                  <h3 className="truncate font-semibold text-foreground">{product.name}</h3>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <MaterialIcon
                        key={i}
                        name="star"
                        filled={i < product.rating}
                        className="text-[16px] text-primary"
                      />
                    ))}
                    <span className="ml-1 text-xs text-muted-foreground">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex flex-col">
                      {product.originalPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => e.preventDefault()}
                      className="rounded-lg bg-accent/10 p-2 text-accent transition-all hover:brightness-110"
                    >
                      <MaterialIcon name="add_shopping_cart" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Promo Banner */}
      <section className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="group relative flex h-[400px] items-center overflow-hidden rounded-2xl shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] group-hover:scale-110"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80')"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent" />
          <div className="relative z-10 max-w-2xl px-10 text-white">
            <h2 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
              Ưu Đãi Công Nghệ <br /> Giảm Đến 40%
            </h2>
            <p className="mb-6 text-white/90">
              Nâng cấp dàn thiết bị của bạn với ưu đãi độc quyền cho điện thoại, laptop và đồ dùng văn phòng.
              Chỉ trong thời gian giới hạn.
            </p>
            <button
              type="button"
              className="rounded-lg bg-white px-8 py-4 text-sm font-bold text-primary shadow-lg transition-all hover:bg-white/90 active:scale-95"
            >
              Mua Ngay Hôm Nay
            </button>
          </div>
        </div>
      </section>

      {/* Trust List */}
      <section className="border-t border-border/30 py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 md:grid-cols-3">
          {[
            { icon: 'local_shipping', title: 'Giao Hàng Nhanh & Miễn Phí', desc: 'Miễn phí giao hàng cho đơn từ 3.500.000đ. Theo dõi và bảo vệ đơn hàng.' },
            { icon: 'verified_user', title: 'Bảo Hành Mở Rộng', desc: 'Bảo hành 2 năm cho mọi sản phẩm công nghệ flagship.' },
            { icon: 'headset_mic', title: 'Hỗ Trợ Chuyên Gia', desc: 'Chuyên viên kỹ thuật hỗ trợ 24/7 cho mọi thiết bị của bạn.' }
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="rounded-full bg-primary/10 p-3">
                <MaterialIcon name={item.icon} className="text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">{item.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
