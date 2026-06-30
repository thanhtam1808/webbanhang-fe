import { useState } from 'react';
import { MaterialIcon } from '@/shared/components/ui/material-icon';
import { mockProductDetail } from '../data/mockProductDetail';

const formatPrice = (value: number) => value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

/**
 * Product Detail page. Currently rendered with a single piece of static
 * mock data (`mockProductDetail`) since the Product module doesn't exist
 * on the backend yet — swap in a real fetch by `id` (from the route
 * params, see App.tsx) once that API is ready.
 */
export const ProductDetailPage = () => {
  const product = mockProductDetail;
  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [activeStorage, setActiveStorage] = useState(0);

  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating % 1 >= 0.5;

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10">
      {/* Product Hero */}
      <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="group relative aspect-square overflow-hidden rounded-xl bg-muted">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="size-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              {product.badge}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`aspect-square overflow-hidden rounded-lg border-2 p-1 transition-colors ${
                  activeImage === i ? 'border-primary' : 'border-transparent hover:border-border'
                }`}
              >
                <img src={img} alt="" className="size-full rounded-md bg-muted object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Config & Purchase */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{product.category}</p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{product.name}</h1>
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <MaterialIcon
                  key={i}
                  name="star"
                  filled={i < fullStars || (i === fullStars && hasHalfStar)}
                  className="text-[18px]"
                />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                ({product.reviewCount.toLocaleString('vi-VN')} đánh giá)
              </span>
            </div>
          </div>

          <div className="text-2xl font-bold text-foreground">
            {formatPrice(product.price)}
            {product.originalPrice && (
              <span className="ml-2 text-base font-normal text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <hr className="border-border" />

          {/* Color selection */}
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Chọn màu sắc</label>
            <div className="flex gap-3">
              {product.colors.map((color, i) => (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => setActiveColor(i)}
                  aria-label={color.label}
                  className={`size-10 rounded-full border-2 transition-all ${
                    activeColor === i ? 'border-primary ring-2 ring-primary/20 ring-offset-2' : 'border-transparent hover:border-border'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <p className="text-sm text-foreground">{product.colors[activeColor].label}</p>
          </div>

          {/* Storage selection */}
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Dung lượng</label>
            <div className="grid grid-cols-3 gap-2">
              {product.storageOptions.map((option, i) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveStorage(i)}
                  className={`rounded-xl border-2 py-3 text-sm transition-all ${
                    activeStorage === i
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border text-foreground hover:border-primary'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              className="w-full rounded-xl bg-primary py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              Thêm vào giỏ hàng
            </button>
            <button
              type="button"
              className="w-full rounded-xl border border-border bg-muted/40 py-4 text-sm font-semibold text-foreground transition-all hover:bg-muted active:scale-[0.98]"
            >
              Thu cũ đổi mới
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2 rounded-lg border border-border/40 bg-muted/30 p-3">
              <MaterialIcon name="local_shipping" className="text-primary" />
              <div>
                <p className="text-xs font-bold text-foreground">Miễn phí vận chuyển</p>
                <p className="text-[11px] text-muted-foreground">Giao hàng trong 3-5 ngày</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/40 bg-muted/30 p-3">
              <MaterialIcon name="verified_user" className="text-primary" />
              <div>
                <p className="text-xs font-bold text-foreground">Bảo hành 2 năm</p>
                <p className="text-[11px] text-muted-foreground">Đã bao gồm bảo vệ</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Bento Grid */}
      <section className="mb-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Định Nghĩa Lại Giới Hạn</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="relative col-span-1 row-span-2 flex min-h-[420px] flex-col justify-end overflow-hidden rounded-xl bg-primary p-8 text-primary-foreground md:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80"
              alt="Chip xử lý"
              className="absolute inset-0 size-full object-cover opacity-30"
            />
            <div className="relative z-10 space-y-2">
              <h3 className="text-2xl font-bold">Neural Core Gen 4</h3>
              <p className="text-primary-foreground/80">
                Chip xử lý smartphone nhanh nhất thế giới với khả năng AI chuyên biệt cho nhiếp ảnh điện ảnh và gaming siêu thực.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-muted p-8 md:col-span-2">
            <div className="flex items-center gap-3">
              <MaterialIcon name="camera_enhance" className="text-[40px] text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Hệ thống camera 200MP</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Chụp ảnh chuyên nghiệp với độ chi tiết vượt trội, ngay cả trong điều kiện thiếu sáng. Cảm biến mới thu được 40% ánh sáng nhiều hơn thế hệ trước.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-primary p-6 text-center text-primary-foreground">
            <MaterialIcon name="bolt" className="text-[40px]" />
            <p className="text-xl font-bold">120W</p>
            <p className="text-xs uppercase tracking-widest">Sạc siêu nhanh</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-muted p-6 text-center">
            <MaterialIcon name="water_drop" className="text-[40px] text-primary" />
            <p className="text-xl font-bold text-foreground">IP68</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Chống nước chuẩn Pro</p>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="mb-16 border-t border-border py-10">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-foreground">Thông Số Kỹ Thuật</h2>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-border">
          {product.specs.map((spec, i) => (
            <div
              key={spec.label}
              className={`grid grid-cols-1 gap-2 p-6 md:grid-cols-3 ${i % 2 === 0 ? 'bg-card' : 'bg-muted/30'} ${
                i > 0 ? 'border-t border-border' : ''
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-foreground">{spec.label}</div>
              <div className="text-sm text-muted-foreground md:col-span-2">{spec.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Tiếng Nói Khách Hàng</h2>
            <p className="text-muted-foreground">Trải nghiệm thực tế từ cộng đồng người dùng của chúng tôi.</p>
          </div>
          <button
            type="button"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Viết đánh giá
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {product.reviews.map((review) => (
            <div key={review.name} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">Người mua đã xác thực</p>
                  </div>
                </div>
                <div className="flex text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <MaterialIcon key={i} name="star" filled={i < review.rating} className="text-[14px]" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-foreground">"{review.comment}"</p>
              <p className="text-xs text-muted-foreground">{review.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
