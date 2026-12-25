// import { CategoryPage } from '@/pages/CategoryPage/CategoryPage';
// import { HomePage } from '../../pages/HomePage/HomePage';
import { Outlet } from 'react-router-dom';
import { Footer } from '../Footer/Footer';
import { Navbar } from '../Navbar/Navbar';

export const Layout = () => {
  return (
    <>
      <Navbar />
      {/* <HomePage /> */}
      {/* <CategoryPage categoryName="test" /> */}
      <Outlet />
      <Footer />
    </>
  );
};
