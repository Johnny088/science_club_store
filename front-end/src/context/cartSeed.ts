import { GALLERY, PRODUCT } from '@/pages/ProductPage/productData';
import type { CartItem } from './cart-context';

export const PRODUCT_CART_ITEM: Omit<CartItem, 'quantity'> = {
  id: PRODUCT.code,
  title: PRODUCT.title,
  price: PRODUCT.price,
  oldPrice: PRODUCT.oldPrice,
  image: GALLERY[0].src,
  code: PRODUCT.code,
};

export const createSeedCartItems = (): CartItem[] => [
  { ...PRODUCT_CART_ITEM, quantity: 1 },
];
