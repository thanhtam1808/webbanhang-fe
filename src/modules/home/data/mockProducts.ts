export interface MockProduct {
  id: string;
  brand: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  badge?: string;
}

/**
 * Temporary static data for the homepage "New Arrivals" section.
 * Replace with a real call to `productApi.list()` once the Product
 * module is ready on the backend.
 */
export const mockFeaturedProducts: MockProduct[] = [
  {
    id: 'p1',
    brand: 'TechZone Audio',
    name: 'SonicWave Gen 2',
    price: 1490000,
    rating: 4,
    reviewCount: 42,
    imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80',
    badge: 'Mới'
  },
  {
    id: 'p2',
    brand: 'TechZone Mobile',
    name: 'CorePhone Ultra X',
    price: 31990000,
    rating: 5,
    reviewCount: 86,
    imageUrl: 'https://images.unsplash.com/photo-1592286927505-1def25115481?w=500&q=80'
  },
  {
    id: 'p3',
    brand: 'TechZone Computing',
    name: 'Core Pro 16" Laptop',
    price: 28500000,
    originalPrice: 32990000,
    rating: 4,
    reviewCount: 31,
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80',
    badge: '-13%'
  },
  {
    id: 'p4',
    brand: 'TechZone Wearables',
    name: 'PulseWatch SE',
    price: 5990000,
    rating: 4,
    reviewCount: 18,
    imageUrl: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&q=80'
  }
];

export const mockCategories = [
  {
    id: 'c1',
    title: 'Điện thoại',
    description: 'Khám phá các flagship mới nhất',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80',
    span: 'large' as const
  },
  {
    id: 'c2',
    title: 'Laptop',
    description: 'Tăng tốc công việc của bạn',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80',
    span: 'wide' as const
  },
  {
    id: 'c3',
    title: 'Phụ kiện',
    imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&q=80',
    span: 'small' as const
  },
  {
    id: 'c4',
    title: 'Thiết bị đeo',
    imageUrl: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&q=80',
    span: 'small' as const
  }
];
