import { HomePage } from '../../pages/HomePage/HomePage';
import { Footer } from '../Footer/Footer';
import { Navbar } from '../Navbar/Navbar';

export const Layout = () => {
  return (
    <>
      <Navbar />
      <HomePage />
      <Footer />
    </>
  );
};
