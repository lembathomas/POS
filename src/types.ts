export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  connected: boolean;
  category: 'payment' | 'accounting' | 'marketing' | 'inventory';
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
}
