export interface MockOrder {
  id: string;
  productName: string;
  imageUrl: string;
  date: string;
  status: 'delivered' | 'in_transit' | 'processing';
  total: number;
}

/**
 * Temporary static data for the "Recent Orders" table on the Profile page.
 * Replace with a real call to an Order API once the Order module exists
 * on the backend.
 */
export const mockOrders: MockOrder[] = [
  {
    id: '#TZ-88921',
    productName: 'Core Pro 16" Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80',
    date: '14/05/2026',
    status: 'delivered',
    total: 58990000
  },
  {
    id: '#TZ-88945',
    productName: 'SonicWave ANC G2',
    imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&q=80',
    date: '02/06/2026',
    status: 'in_transit',
    total: 6990000
  },
  {
    id: '#TZ-89012',
    productName: 'Typist Mech X-1',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80',
    date: '10/06/2026',
    status: 'processing',
    total: 2490000
  }
];

export const statusLabel: Record<MockOrder['status'], string> = {
  delivered: 'Đã giao',
  in_transit: 'Đang vận chuyển',
  processing: 'Đang xử lý'
};

export const statusClass: Record<MockOrder['status'], string> = {
  delivered: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  in_transit: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  processing: 'bg-amber-500/10 text-amber-600 border-amber-500/20'
};
