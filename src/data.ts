import { Product, Integration, SalesData } from './types';

export const mockProducts: Product[] = [
  { id: '1', name: 'Espresso', price: 3.50, category: 'Coffee', stock: 100 },
  { id: '2', name: 'Latte', price: 4.50, category: 'Coffee', stock: 100 },
  { id: '3', name: 'Cappuccino', price: 4.50, category: 'Coffee', stock: 100 },
  { id: '4', name: 'Americano', price: 3.00, category: 'Coffee', stock: 100 },
  { id: '5', name: 'Mocha', price: 5.00, category: 'Coffee', stock: 100 },
  { id: '6', name: 'Iced Coffee', price: 4.00, category: 'Coffee', stock: 100 },
  { id: '7', name: 'Croissant', price: 3.50, category: 'Pastry', stock: 20 },
  { id: '8', name: 'Blueberry Muffin', price: 3.00, category: 'Pastry', stock: 15 },
  { id: '9', name: 'Chocolate Chip Cookie', price: 2.50, category: 'Pastry', stock: 30 },
  { id: '10', name: 'Avocado Toast', price: 8.50, category: 'Food', stock: 10 },
  { id: '11', name: 'Breakfast Sandwich', price: 7.50, category: 'Food', stock: 12 },
  { id: '12', name: 'Green Tea', price: 3.00, category: 'Tea', stock: 50 },
  { id: '13', name: 'Earl Grey', price: 3.00, category: 'Tea', stock: 50 },
  { id: '14', name: 'Matcha Latte', price: 5.50, category: 'Tea', stock: 40 },
  { id: '15', name: 'Orange Juice', price: 4.50, category: 'Cold Drinks', stock: 25 },
  { id: '16', name: 'Sparkling Water', price: 2.50, category: 'Cold Drinks', stock: 40 },
];

export const mockIntegrations: Integration[] = [
  { id: 'stripe', name: 'Stripe', description: 'Process credit card payments securely.', icon: 'CreditCard', connected: true, category: 'payment' },
  { id: 'square', name: 'Square POS', description: 'Sync offline and online sales.', icon: 'Square', connected: false, category: 'payment' },
  { id: 'quickbooks', name: 'QuickBooks', description: 'Automate your accounting and bookkeeping.', icon: 'BookOpen', connected: true, category: 'accounting' },
  { id: 'xero', name: 'Xero', description: 'Beautiful accounting software.', icon: 'FileText', connected: false, category: 'accounting' },
  { id: 'mailchimp', name: 'Mailchimp', description: 'Send marketing emails to customers.', icon: 'Mail', connected: false, category: 'marketing' },
  { id: 'shopify', name: 'Shopify', description: 'Sync inventory with your online store.', icon: 'ShoppingBag', connected: true, category: 'inventory' },
];

export const mockSalesData: SalesData[] = [
  { date: 'Mon', revenue: 1250, orders: 145 },
  { date: 'Tue', revenue: 1400, orders: 160 },
  { date: 'Wed', revenue: 1100, orders: 120 },
  { date: 'Thu', revenue: 1600, orders: 180 },
  { date: 'Fri', revenue: 2100, orders: 240 },
  { date: 'Sat', revenue: 2800, orders: 310 },
  { date: 'Sun', revenue: 2400, orders: 280 },
];
