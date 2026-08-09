import React, { useState, useEffect } from 'react';
import { MenuItem, Order, CartItem, OrderStatus } from './types';
import {
  getStoredMenuItems,
  saveStoredMenuItems,
  getStoredOrders,
  saveStoredOrders,
  getStoredCart,
  saveStoredCart,
  resetDataToDefault
} from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudentCatalog } from './components/StudentCatalog';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { DigitalReceiptModal } from './components/DigitalReceiptModal';
import { StudentOrders } from './components/StudentOrders';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(getStoredMenuItems);
  const [orders, setOrders] = useState<Order[]>(getStoredOrders);
  const [cart, setCart] = useState<CartItem[]>(getStoredCart);

  const [currentView, setCurrentView] = useState<'siswa' | 'admin'>('siswa');
  const [activeTab, setActiveTab] = useState<any>('katalog');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedOrderForReceipt, setSelectedOrderForReceipt] = useState<Order | null>(null);

  // Sync with LocalStorage
  useEffect(() => {
    saveStoredMenuItems(menuItems);
  }, [menuItems]);

  useEffect(() => {
    saveStoredOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveStoredCart(cart);
  }, [cart]);

  // Cart Quantities map for quick lookup
  const cartQuantities: Record<string, number> = {};
  cart.forEach((c) => {
    cartQuantities[c.menuItem.id] = c.quantity;
  });

  // Add Item to Cart (with Real-time Stock Check Branch)
  const handleAddToCart = (item: MenuItem) => {
    if (item.stock <= 0) return;

    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === item.id);
      if (existing) {
        if (existing.quantity >= item.stock) return prevCart; // Cap at max available stock
        return prevCart.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      } else {
        return [...prevCart, { menuItem: item, quantity: 1 }];
      }
    });

    setIsCartOpen(true);
  };

  // Update Cart Item Quantity
  const handleUpdateCartQuantity = (menuId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.menuItem.id === menuId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            // Check real time stock limit
            if (newQty > item.menuItem.stock) return item;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  // Remove Item From Cart
  const handleRemoveFromCart = (menuId: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.menuItem.id !== menuId));
  };

  // Order Complete Handler (IPO Output)
  const handleOrderComplete = (newOrder: Order) => {
    // 1. Add order
    setOrders((prev) => [newOrder, ...prev]);

    // 2. Decrement real-time menu stock quota
    setMenuItems((prevMenu) =>
      prevMenu.map((m) => {
        const orderedItem = newOrder.items.find((i) => i.menuId === m.id);
        if (orderedItem) {
          return {
            ...m,
            stock: Math.max(0, m.stock - orderedItem.quantity)
          };
        }
        return m;
      })
    );

    // 3. Clear cart
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);

    // 4. Show Digital Receipt instantly
    setSelectedOrderForReceipt(newOrder);
  };

  // Admin Order Status Update
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
    );
  };

  // Admin Stock Quota Update
  const handleUpdateMenuStock = (menuId: string, newStock: number) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === menuId ? { ...m, stock: newStock } : m))
    );
  };

  // Admin Add New Menu Item
  const handleAddMenuItem = (newItemData: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...newItemData,
      id: `menu-${Date.now()}`
    };
    setMenuItems((prev) => [newItem, ...prev]);
  };

  // Admin Delete Menu Item
  const handleDeleteMenuItem = (menuId: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== menuId));
  };

  // Reset Demo Data
  const handleResetData = () => {
    const res = resetDataToDefault();
    setMenuItems(res.menu);
    setOrders(res.orders);
    setCart(res.cart);
    setSelectedOrderForReceipt(null);
  };

  const pendingOrdersCount = orders.filter((o) => o.orderStatus === 'Menunggu Konfirmasi').length;

  return (
    <div className="min-h-screen bg-emerald-50/30 font-sans text-gray-900 flex flex-col justify-between selection:bg-emerald-200">
      <div>
        {/* Navigation Header */}
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
          openCart={() => setIsCartOpen(true)}
          pendingOrdersCount={pendingOrdersCount}
        />

        {/* Main Content Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {currentView === 'siswa' ? (
            <>
              {activeTab === 'katalog' && (
                <StudentCatalog
                  menuItems={menuItems}
                  addToCart={handleAddToCart}
                  cartQuantities={cartQuantities}
                />
              )}

              {activeTab === 'pesanan' && (
                <StudentOrders
                  orders={orders}
                  onSelectOrder={(order) => setSelectedOrderForReceipt(order)}
                />
              )}
            </>
          ) : (
            <AdminDashboard
              menuItems={menuItems}
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onUpdateMenuStock={handleUpdateMenuStock}
              onAddMenuItem={handleAddMenuItem}
              onDeleteMenuItem={handleDeleteMenuItem}
              onResetData={handleResetData}
            />
          )}
        </main>
      </div>

      {/* Cart Drawer Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={handleUpdateCartQuantity}
        removeItem={handleRemoveFromCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal (Input & Process Algorithm IPO) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />

      {/* Struk Digital Interaktif Modal (IPO Output) */}
      <DigitalReceiptModal
        order={selectedOrderForReceipt}
        onClose={() => setSelectedOrderForReceipt(null)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
