import { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { MenuItem } from '../config/site';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  entries: CartEntry[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  addItem: (item: MenuItem) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const STORAGE_KEY = 'thedailygrind_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const addItem = (item: MenuItem) => {
    setEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setEntries((prev) => prev.filter((e) => e.item.id !== itemId));
      return;
    }
    setEntries((prev) =>
      prev.map((e) => (e.item.id === itemId ? { ...e, quantity } : e))
    );
  };

  const removeItem = (itemId: string) => {
    setEntries((prev) => prev.filter((e) => e.item.id !== itemId));
  };

  const clearCart = () => setEntries([]);

  const getItemQuantity = (itemId: string) =>
    entries.find((e) => e.item.id === itemId)?.quantity ?? 0;

  const { totalItems, subtotal } = useMemo(() => {
    return entries.reduce(
      (acc, entry) => {
        acc.totalItems += entry.quantity;
        acc.subtotal += entry.item.price * entry.quantity;
        return acc;
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [entries]);

  return (
    <CartContext.Provider
      value={{
        entries,
        isOpen,
        totalItems,
        subtotal,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        getItemQuantity,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        toggleCart: () => setIsOpen((prev) => !prev),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
