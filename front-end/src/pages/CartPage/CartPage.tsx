import { Link } from 'react-router-dom';
import homeIcon from '@/assets/icons/category_hero_icon.svg';
import arrowIcon from '@/assets/icons/category_arrow.svg';
import cartIcon from '@/assets/cart.png';
import { Icon } from '@/components/Icon';
import { ProductSlider } from '@/components/ProductSlider/ProductSlider';
import { QuantityControl } from '@/components/QuantityControl/QuantityControl';
import { useCart } from '@/context/cart-context';
import type { CartItem } from '@/context/cart-context';
import { BEST_OFFERS } from '@/constants';
import { formatUah } from '@/utils/formatPrice';

const CartItemCard = ({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}: {
  item: CartItem;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
}) => (
  <article className="grid min-h-[188px] grid-cols-[160px_minmax(0,1fr)_auto_auto_auto] items-start gap-x-5 border-2 border-black bg-my-white p-3 shadow-[4px_4px_0_0_#000]">
    <div className="size-40 shrink-0 bg-my-white">
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          className="size-full object-contain"
        />
      )}
    </div>

    <div className="min-w-0 pt-0.5">
      <h2 className="max-w-[390px] text-[19px] font-medium leading-[1.3]">
        {item.title}
      </h2>
      {item.code && (
        <p className="mt-7 text-[16px] leading-none text-[#7a7a7a]">
          Код товару: {item.code}
        </p>
      )}
    </div>

    <QuantityControl
      quantity={item.quantity}
      onDecrease={onDecrease}
      onIncrease={onIncrease}
      className="pt-0.5"
    />

    <div className="flex min-w-[70px] flex-col items-end gap-1.5 pt-0.5 leading-none">
      {item.oldPrice !== undefined && (
        <span className="text-[16px] text-[#8c8c8c] line-through">
          {formatUah(item.oldPrice)}
        </span>
      )}
      <span className="text-[20px] font-bold">{formatUah(item.price)}</span>
    </div>

    <button
      type="button"
      onClick={onRemove}
      aria-label={`Видалити «${item.title}» з кошика`}
      title="Видалити товар"
      className="flex size-9 items-center justify-center justify-self-end rounded-sm transition-transform hover:scale-110 active:scale-95"
    >
      <Icon name="trash" className="size-6" />
    </button>
  </article>
);

const EmptyCart = () => (
  <div className="flex flex-col items-center border-2 border-black bg-my-white px-8 py-14 text-center shadow-[4px_4px_0_0_#000]">
    <img src={cartIcon} alt="" className="size-14" />
    <h2 className="mt-4 text-[26px] font-bold leading-tight">
      Ваш кошик порожній
    </h2>
    <p className="mt-2 max-w-[520px] text-[16px] leading-snug text-[#555]">
      Додайте товари до кошика, щоб оформити замовлення. Ми допоможемо підібрати
      конструктор для навчання та творчості.
    </p>
    <Link
      to="/category/1"
      className="mt-6 flex h-12 items-center justify-center border-2 border-black bg-my-dot-pink px-7 text-[18px] font-bold text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
    >
      Перейти до каталогу
    </Link>
  </div>
);

export const CartPage = () => {
  const { items, subtotal, removeItem, setQuantity } = useCart();

  const handleDecrease = (item: CartItem) => {
    if (item.quantity <= 1) {
      removeItem(item.id);
      return;
    }

    setQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = (item: CartItem) => {
    setQuantity(item.id, item.quantity + 1);
  };

  return (
    <>
      <section className="mx-auto mt-12 w-360 px-20 font-['Onest'] text-black">
        <nav
          aria-label="Навігація"
          className="mb-6 flex items-center gap-2 text-[20px] font-bold leading-none"
        >
          <Link to="/" aria-label="На головну" className="shrink-0">
            <img src={homeIcon} alt="" className="size-10" />
          </Link>
          <img src={arrowIcon} alt="" className="size-5 shrink-0" />
          <span aria-current="page">Кошик</span>
        </nav>

        <div className="mb-8 flex items-center gap-3">
          <img src={cartIcon} alt="" className="size-9 shrink-0" />
          <h1 className="text-[32px] font-bold leading-none">У кошику:</h1>
        </div>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_300px] items-start gap-8">
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onDecrease={() => handleDecrease(item)}
                  onIncrease={() => handleIncrease(item)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </div>

            <aside
              aria-label="Підсумок кошика"
              className="flex min-h-[188px] flex-col border-2 border-black bg-my-white p-4 shadow-[4px_4px_0_0_#000]"
            >
              <div className="flex items-baseline justify-between gap-3 leading-none">
                <span className="text-[18px] font-bold">Загальна сума:</span>
                <span className="whitespace-nowrap text-[20px] font-bold">
                  {formatUah(subtotal)}
                </span>
              </div>

              <Link
                to="/payment"
                state={{ fromCart: true }}
                className="mt-5 flex h-11 items-center justify-center border-2 border-black bg-my-dot-pink px-3 text-center text-[16px] font-bold leading-none text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                Оформити замовлення
              </Link>

              <Link
                to="/"
                className="mt-auto pt-6 text-center text-[18px] font-medium leading-none text-my-dot-pink transition-colors hover:text-[#6f22d6] hover:underline"
              >
                Продовжити покупки
              </Link>
            </aside>
          </div>
        )}
      </section>

      <div className="mt-16">
        <ProductSlider
          title="З цим товаром купують"
          products={BEST_OFFERS}
          actionLabel="Дивитись всі"
          actionTo="/category/1"
        />
      </div>
    </>
  );
};
