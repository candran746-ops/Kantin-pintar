import { MenuItem, Order, CartItem } from '../types';
import { INITIAL_MENU_ITEMS, INITIAL_ORDERS } from '../data/mockData';

const MENU_KEY = 'kantin_pintar_menu_v1';
const ORDERS_KEY = 'kantin_pintar_orders_v1';
const CART_KEY = 'kantin_pintar_cart_v1';

export const getStoredMenuItems = (): MenuItem[] => {
  try {
    const data = localStorage.getItem(MENU_KEY);
    return data ? JSON.parse(data) : INITIAL_MENU_ITEMS;
  } catch (e) {
    console.error('Failed to load menu items from storage', e);
    return INITIAL_MENU_ITEMS;
  }
};

export const saveStoredMenuItems = (items: MenuItem[]) => {
  try {
    localStorage.setItem(MENU_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save menu items to storage', e);
  }
};

export const getStoredOrders = (): Order[] => {
  try {
    const data = localStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : INITIAL_ORDERS;
  } catch (e) {
    console.error('Failed to load orders from storage', e);
    return INITIAL_ORDERS;
  }
};

export const saveStoredOrders = (orders: Order[]) => {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save orders to storage', e);
  }
};

export const getStoredCart = (): CartItem[] => {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveStoredCart = (cart: CartItem[]) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error('Failed to save cart to storage', e);
  }
};

export const resetDataToDefault = () => {
  localStorage.setItem(MENU_KEY, JSON.stringify(INITIAL_MENU_ITEMS));
  localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
  localStorage.setItem(CART_KEY, JSON.stringify([]));
  return {
    menu: INITIAL_MENU_ITEMS,
    orders: INITIAL_ORDERS,
    cart: []
  };
};

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
};
