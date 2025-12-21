import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartExtra {
  name: string;
  price: number;
  quantity: number;
}

export interface CartItem {
  id: number;
  cartItemId: string; // Unique ID for each cart entry (allows same product with different extras)
  title: string;
  description: string;
  price: string;
  quantity: number;
  image?: string;
  extras?: CartExtra[];
  notes?: string;
  veganYoghurt?: boolean;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity' | 'cartItemId'>, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: Omit<CartItem, 'quantity' | 'cartItemId'>, quantity: number = 1) => {
    const cartItemId = `${item.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setItems(prevItems => {
      // For items with extras or notes, always add as new entry
      if (item.extras?.length || item.notes || item.veganYoghurt) {
        return [...prevItems, { ...item, cartItemId, quantity }];
      }
      // For simple items, check if same item exists
      const existingItem = prevItems.find(i => i.id === item.id && !i.extras?.length && !i.notes);
      if (existingItem) {
        return prevItems.map(i =>
          i.cartItemId === existingItem.cartItemId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prevItems, { ...item, cartItemId, quantity }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setItems(prevItems => prevItems.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setItems(prevItems =>
      prevItems.map(item =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const basePrice = parseFloat(item.price.replace(',', '.').replace('€', ''));
      const extrasPrice = item.extras?.reduce((sum, extra) => sum + (extra.price * extra.quantity), 0) || 0;
      return total + (basePrice + extrasPrice) * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
