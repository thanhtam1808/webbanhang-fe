export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  initials: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProductDetail {
  id: string;
  badge: string;
  category: string;
  name: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  images: string[];
  colors: { hex: string; label: string }[];
  storageOptions: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
}

/**
 * Temporary static data for the Product Detail page. Replace with a call
 * to `productApi.getById(id)` once the Product module is ready on the
 * backend — the route param `id` is already wired up in App.tsx.
 */
export const mockProductDetail: ProductDetail = {
  id: 'p1',
  badge: 'Hàng Mới Về',
  category: 'Dòng Flagship',
  name: 'CorePhone Ultra X',
  rating: 4.5,
  reviewCount: 12482,
  price: 31990000,
  originalPrice: 34990000,
  images: [
    'https://images.unsplash.com/photo-1592286927505-1def25115481?w=900&q=80',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&q=80',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=300&q=80',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&q=80'
  ],
  colors: [
    { hex: '#1E293B', label: 'Titanium Black' },
    { hex: '#E2E8F0', label: 'Titanium White' },
    { hex: '#71717A', label: 'Titanium Grey' },
    { hex: '#0F172A', label: 'Titanium Navy' }
  ],
  storageOptions: ['256GB', '512GB', '1TB'],
  specs: [
    { label: 'Màn hình', value: '6.8 inch Dynamic AMOLED 3X, 3200 x 1440 (QHD+), 120Hz LTPO, độ sáng tối đa 2500 nits' },
    { label: 'Chip xử lý', value: 'Core Snapdragon 8 Gen 4 (4nm), CPU 8 nhân, GPU Adreno 750, AI Engine Neural Core' },
    { label: 'RAM / Bộ nhớ', value: 'RAM 12GB / 16GB LPDDR5X, bộ nhớ UFS 4.0 lên đến 1TB' },
    { label: 'Camera', value: 'Camera chính 200MP (f/1.7, OIS), Tele 50MP (Zoom quang 5x), Ultra-wide 12MP (FOV 120°), quay video 8K@30fps' },
    { label: 'Pin', value: 'Pin Lithium-ion 5000mAh, sạc nhanh 120W, sạc không dây 50W, sạc ngược không dây' }
  ],
  reviews: [
    {
      initials: 'JD',
      name: 'James D.',
      rating: 5,
      comment: 'Chất lượng camera thực sự ấn tượng. Chuyển từ máy DSLR mà vẫn bị choáng vì độ chi tiết từ cảm biến 200MP. Điện thoại tốt nhất tôi từng dùng.',
      date: '2 ngày trước'
    },
    {
      initials: 'SL',
      name: 'Sarah L.',
      rating: 4,
      comment: 'Pin dùng được 2 ngày với mức sử dụng trung bình. Sạc siêu nhanh là cứu cánh thực sự — từ 0 đến 100% trong 20 phút.',
      date: '1 tuần trước'
    },
    {
      initials: 'MK',
      name: 'Marcus K.',
      rating: 5,
      comment: 'Lớp vỏ Titanium cầm rất sang trọng. Nhẹ bất ngờ so với kích thước nhưng vẫn cảm giác chắc chắn. Phần mềm mượt mà tuyệt đối.',
      date: '2 tuần trước'
    }
  ]
};
