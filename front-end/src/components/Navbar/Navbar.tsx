import { UserIcon } from '@heroicons/react/24/outline';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { GiftIcon } from '@heroicons/react/24/outline';
export const Navbar = () => {
  return (
    <nav className="bg-my-gray items-center pt-8.5 pb-6 flex w-360 mx-auto mb-3.5">
      <p className="text-[32px] font-bold leading-none tracking-normal ms-23 me-10">
        Logo
      </p>
      <button
        className=" Font-[Inter] font-normal text-[20px] leading-none tracking-normal
       bg-buttons-bg text-buttons-text px-20 py-4"
      >
        Catalog
      </button>
      <form action="" className="flex me-12">
        <input type="text" className="w-125 h-14 border border-black" />
        <button
          className="Font-[Inter] font-normal text-[20px] leading-none 
        tracking-normal bg-buttons-bg text-buttons-text
        px-12 py-4
        "
        >
          Search
        </button>
      </form>
      <div className="flex">
        <button className="flex flex-col items-center pe-7.5">
          <GiftIcon className="size-6" />
          Wishlist
        </button>
        <button className="flex flex-col items-center pe-7.5">
          <ShoppingCartIcon className="size-6" />
          Cart
        </button>
        <button className="flex flex-col items-center">
          <UserIcon className="size-6" />
          Login
        </button>
      </div>
    </nav>
  );
};
