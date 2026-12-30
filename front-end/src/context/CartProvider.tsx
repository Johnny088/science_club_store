import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from './cart-context';
import type { CartContextValue, CartItem } from './cart-context';
import { createSeedCartItems } from './cartSeed';

const STORAGE_KEY = 'squad-robots:cart';

type CartState = {
  items: CartItem[];
  touched: boolean;
};

const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    typeof item.quantity === 'number' &&
    Number.isFinite(item.quantity) &&
    item.quantity > 0 &&
    (item.oldPrice === undefined ||
      (typeof item.oldPrice === 'number' && Number.isFinite(item.oldPrice))) &&
    (item.image === undefined || typeof item.image === 'string') &&
    (item.code === undefined || typeof item.code === 'string')
  );
};

const readStoredState = (): CartState | null => {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);

    // Legacy format: a plain array of cart items.
    if (Array.isArray(parsed)) {
      return { items: parsed.filter(isCartItem), touched: true };
    }

    if (typeof parsed !== 'object' || parsed === null) return null;

    const stored = parsed as { items?: unknown; touched?: unknown };

    if (!Array.isArray(stored.items)) return null;

    return {
      items: stored.items.filter(isCartItem),
      touched: stored.touched === true,
    };
  } catch {
    // Broken JSON or blocked storage — fall back to the seeded cart.
    return null;
  }
};

type CartProviderProps = {
  children: ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
  const [state, setState] = useState<CartState>(
    () => readStoredState() ?? { items: createSeedCartItems(), touched: false }
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode / quota) — the cart still
      // works in memory for the current session.
    }
  }, [state]);

  const updateItems = useCallback(
    (updater: (items: CartItem[]) => CartItem[]) => {
      setState((prev) => ({ items: updater(prev.items), touched: true }));
    },
    []
  );

  const addItem = useCallback<CartContextValue['addItem']>(
    (product, quantity = 1) => {
      const amount = Math.floor(quantity);
      if (!Number.isFinite(amount) || amount <= 0) return;

      updateItems((items) => {
        const existing = items.find((item) => item.id === product.id);

        if (existing) {
          return items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + amount }
              : item
          );
        }

        return [...items, { ...product, quantity: amount }];
      });
    },
    [updateItems]
  );

  const removeItem = useCallback<CartContextValue['removeItem']>(
    (id) => {
      updateItems((items) => items.filter((item) => item.id !== id));
    },
    [updateItems]
  );

  const setQuantity = useCallback<CartContextValue['setQuantity']>(
    (id, quantity) => {
      const amount = Math.floor(quantity);
      if (!Number.isFinite(amount)) return;

      updateItems((items) =>
        amount <= 0
          ? items.filter((item) => item.id !== id)
          : items.map((item) =>
              item.id === id ? { ...item, quantity: amount } : item
            )
      );
    },
    [updateItems]
  );

  const clearCart = useCallback(() => {
    updateItems(() => []);
  }, [updateItems]);

  const { items, touched } = state;

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return {
      items,
      itemCount,
      subtotal,
      isPristine: !touched,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    };
  }, [items, touched, addItem, removeItem, setQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
