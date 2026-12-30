import { Route, Routes } from 'react-router-dom';
import { Layout } from '../Layout/Layout';
import { HomePage } from '@/pages/HomePage/HomePage';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import { CategoryPage } from '@/pages/CategoryPage/CategoryPage';
import { ProductPage } from '@/pages/ProductPage/ProductPage';
import { CartPage } from '@/pages/CartPage/CartPage';
import { PaymentPage } from '@/pages/PaymentPage/PaymentPage';
import { CartProvider } from '@/context/CartProvider';

export const App = () => {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/products/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </CartProvider>
  );
};
