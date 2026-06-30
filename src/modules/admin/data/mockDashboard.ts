export interface TopProduct {
  name: string;
  sales: number;
  price: number;
  imageUrl: string;
}

export interface AdminOrder {
  id: string;
  customer: string;
  initials: string;
  date: string;
  status: 'paid' | 'pending' | 'shipped';
  amount: number;
}

/**
 * Temporary static data for the Admin Dashboard. Replace with real calls
 * to Order / Product APIs once those modules exist on the backend.
 */
export const mockMetrics = {
  monthlyRevenue: 124500000,
  revenueTrend: '+12.5%',
  activeOrders: 156,
  newCustomers: 42
};

export const mockSalesTrend = [30, 45, 38, 70, 55, 90, 75]; // percentage heights, Mon-Sun

export const mockTopProducts: TopProduct[] = [
  {
    name: 'TechZone Phone Pro',
    sales: 1204,
    price: 23990000,
    imageUrl: 'https://images.unsplash.com/photo-1592286927505-1def25115481?w=100&q=80'
  },
  {
    name: 'Sonic Bloom XR',
    sales: 856,
    price: 8490000,
    imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&q=80'
  },
  {
    name: 'TechZone Book Air',
    sales: 432,
    price: 31990000,
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80'
  }
];

export const mockAdminOrders: AdminOrder[] = [
  { id: '#TZ-88210', customer: 'Trần Văn An', initials: 'TA', date: '12/06/2026', status: 'paid', amount: 28990000 },
  { id: '#TZ-88209', customer: 'Nguyễn Thị Mai', initials: 'NM', date: '12/06/2026', status: 'pending', amount: 10590000 },
  { id: '#TZ-88208', customer: 'Lê Hoàng Bảo', initials: 'LB', date: '11/06/2026', status: 'shipped', amount: 72400000 },
  { id: '#TZ-88207', customer: 'Phạm Thu Hà', initials: 'PH', date: '11/06/2026', status: 'paid', amount: 2090000 }
];

export const orderStatusLabel: Record<AdminOrder['status'], string> = {
  paid: 'Đã thanh toán',
  pending: 'Đang chờ',
  shipped: 'Đã gửi hàng'
};

export const orderStatusClass: Record<AdminOrder['status'], string> = {
  paid: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  shipped: 'bg-blue-100 text-blue-700'
};
