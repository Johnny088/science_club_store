import logo from '../../assets/logo.png';
import catalog from '../../assets/catalog.png';
import catalogArrow from '../../assets/catalog_vector.png';
import searchIcon from '../../assets/search_icon.png';
import wishList from '../../assets/wish_list.png';
import cart from '../../assets/cart.png';
import loginIcon from '../../assets/login_icon.png';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="bg-my-white items-center pt-5 pb-6 flex w-360 mx-auto mb-3.5">
      <Link to={'/'} className="cursor-pointer ms-20 me-17.5">
        <img src={logo} alt="logo" />
      </Link>

      <div
        className=" flex ps-4 pe-3 py-3.5
       text-buttons-bg bg-buttons-text border items-center
       shadow-[4px_4px_0_0_#000]"
      >
        <span className="pe-3.5">
          <img src={catalog} alt="catalog icon" className=" size-5 shrink-0" />
        </span>
        <p className="me-2.5 ">Каталог</p>
        <span className="me-2.5">
          <img
            src={catalogArrow}
            alt="arrow"
            className="block w-4 h-auto shrink-0"
          />
        </span>
      </div>
      <form action="" className="flex me-12 relative">
        <img
          src={searchIcon}
          alt="search icon"
          className="block size-5 
        pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 object-contain"
        />
        <input
          type="text"
          className="w-125 h-14 border border-black ps-13 text-[16px] font-bold"
          placeholder="Я шукаю..."
        />
        <button
          className="Font-[Inter] font-normal leading-none 
        tracking-normal text-buttons-bg bg-buttons-text
        px-12 py-4 border 
        shadow-[4px_4px_0_0_#000]
        text-[16px] 
        "
        >
          Шукати
        </button>
      </form>
      <div className="flex items-center">
        <button className="flex flex-col items-center pe-7.5">
          <img src={wishList} alt="wish list" className="size-7.5" />
          <p className="text-[16px] font-medium">Бажання</p>
        </button>
        <Link to="/cart" className="flex flex-col items-center pe-7.5">
          <img src={cart} alt="" className="size-7.5" />
          <p className="text-[16px] font-medium">Кошик</p>
        </Link>
        <button className="flex flex-col items-center">
          <img src={loginIcon} alt="login icon" className="size-7.5" />
          <p className="text-[16px] font-medium">Вхід</p>
        </button>
      </div>
    </nav>
  );
};
