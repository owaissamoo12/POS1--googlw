
export enum OrderType {
  DINE_IN = 'Dine-in',
  TAKEAWAY = 'Takeaway'
}

export enum TableStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied'
}

export enum PaymentMethod {
  CASH = 'Cash',
  CARD = 'Card'
}

export interface Category {
  id: string;
  name: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  available: boolean;
}

export interface Table {
  id: string;
  name: string;
  status: TableStatus;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  tableId?: string;
  items: OrderItem[];
  type: OrderType;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'pending' | 'paid' | 'held';
  paymentMethod?: PaymentMethod;
  timestamp: number;
}

export interface DailySummary {
  totalSales: number;
  orderCount: number;
  cashTotal: number;
  cardTotal: number;
}
