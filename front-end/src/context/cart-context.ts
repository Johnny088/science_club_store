import { createContext, useContext } from 'react';

export type CartItem = {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  image?: string;
  code?: string;
  quantity: number;
};

export type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  /** True until the customer changes the cart (updates qty, removes or adds items). */
  isPristine: boolean;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
};
