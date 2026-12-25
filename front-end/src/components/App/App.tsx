import { Route, Routes } from 'react-router-dom';
import { Layout } from '../Layout/Layout';
import { HomePage } from '@/pages/HomePage/HomePage';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import { CategoryPage } from '@/pages/CategoryPage/CategoryPage';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
