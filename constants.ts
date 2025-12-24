
import { MenuItem, Category, Table, TableStatus } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Coffee' },
  { id: '2', name: 'Snacks' },
  { id: '3', name: 'Meals' },
  { id: '4', name: 'Cold Drinks' }
];

export const INITIAL_MENU: MenuItem[] = [
  { id: 'm1', name: 'Espresso', price: 3.5, categoryId: '1', available: true },
  { id: 'm2', name: 'Latte', price: 4.5, categoryId: '1', available: true },
  { id: 'm3', name: 'Cappuccino', price: 4.5, categoryId: '1', available: true },
  { id: 'm4', name: 'Croissant', price: 3.0, categoryId: '2', available: true },
  { id: 'm5', name: 'Muffin', price: 3.5, categoryId: '2', available: true },
  { id: 'm6', name: 'Club Sandwich', price: 8.5, categoryId: '3', available: true },
  { id: 'm7', name: 'Caesar Salad', price: 7.0, categoryId: '3', available: true },
  { id: 'm8', name: 'Iced Tea', price: 3.5, categoryId: '4', available: true },
  { id: 'm9', name: 'Fresh Juice', price: 5.0, categoryId: '4', available: true },
];

export const INITIAL_TABLES: Table[] = [
  { id: 't1', name: 'T1', status: TableStatus.AVAILABLE },
  { id: 't2', name: 'T2', status: TableStatus.AVAILABLE },
  { id: 't3', name: 'T3', status: TableStatus.AVAILABLE },
  { id: 't4', name: 'T4', status: TableStatus.AVAILABLE },
  { id: 't5', name: 'T5', status: TableStatus.AVAILABLE },
  { id: 't6', name: 'T6', status: TableStatus.AVAILABLE },
  { id: 't7', name: 'T7', status: TableStatus.AVAILABLE },
  { id: 't8', name: 'T8', status: TableStatus.AVAILABLE },
];

export const TAX_RATE = 0.1; // 10%
