import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import homeIcon from '@/assets/icons/category_hero_icon.svg';
import arrowIcon from '@/assets/icons/category_arrow.svg';
import cartIcon from '@/assets/cart.png';
import { Icon } from '@/components/Icon';
import {
  CheckboxOption,
  RadioOption,
} from '@/components/FormControls/FormControls';
import { QuantityControl } from '@/components/QuantityControl/QuantityControl';
import { useCart } from '@/context/cart-context';
import type { CartItem } from '@/context/cart-context';
import { PRODUCT_CART_ITEM } from '@/context/cartSeed';
import { formatUah } from '@/utils/formatPrice';

type DeliveryType = 'branch' | 'postomat' | 'courier' | 'pickup';
type PaymentType = 'cash' | 'card';
type CustomerType = 'new' | 'returning';
type RecipientType = 'self' | 'other';

type DeliveryOption = {
  id: DeliveryType;
  lines: [string, string];
  price: number;
  addressPlaceholder?: string;
  commentPlaceholder?: string;
};

const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'branch',
    lines: ['Відділення', 'Нової Пошти'],
    price: 129,
    addressPlaceholder: 'Відділення Нової Пошти',
    commentPlaceholder: 'Коментар до доставки',
  },
  {
    id: 'postomat',
    lines: ['Поштомат', 'Нової Пошти'],
    price: 129,
    addressPlaceholder: 'Поштомат Нової Пошти',
    commentPlaceholder: 'Коментар до доставки',
  },
  {
    id: 'courier',
    lines: ["Кур'єр", 'Нової Пошти'],
    price: 129,
    addressPlaceholder: 'Адреса',
    commentPlaceholder: "Коментар кур'єру",
  },
  {
    id: 'pickup',
    lines: ['Самовивіз', 'з магазину'],
    price: 0,
  },
];

const PAYMENT_OPTIONS: { id: PaymentType; label: string }[] = [
  { id: 'cash', label: 'Готівкою при отриманні' },
  { id: 'card', label: 'Карткою на сайті' },
];

const CITIES = [
  'Київ',
  'Львів',
  'Одеса',
  'Харків',
  'Дніпро',
  'Запоріжжя',
  'Вінниця',
  'Полтава',
  'Івано-Франківськ',
  'Тернопіль',
];

const STORE_ADDRESS = 'м. Київ, вул. Гришка, 3-А';

type CheckoutForm = {
  customerType: CustomerType;
  createAccount: boolean;
  callsign: string;
  firstName: string;
  phone: string;
  email: string;
  recipientType: RecipientType;
  recipientName: string;
  recipientPhone: string;
  noCallback: boolean;
  delivery: DeliveryType;
  settlement: string;
  address: string;
  courierComment: string;
  payment: PaymentType;
  orderComment: string;
};

const INITIAL_FORM: CheckoutForm = {
  customerType: 'new',
  createAccount: false,
  callsign: '',
  firstName: '',
  phone: '',
  email: '',
  recipientType: 'self',
  recipientName: '',
  recipientPhone: '',
  noCallback: true,
  delivery: 'courier',
  settlement: '',
  address: '',
  courierComment: '',
  payment: 'cash',
  orderComment: '',
};

type TextField =
  | 'callsign'
  | 'firstName'
  | 'phone'
  | 'email'
  | 'recipientName'
  | 'recipientPhone'
  | 'settlement'
  | 'address'
  | 'courierComment'
  | 'orderComment';

type RequiredField =
  | 'callsign'
  | 'firstName'
  | 'phone'
  | 'email'
  | 'recipientName'
  | 'recipientPhone'
  | 'settlement'
  | 'address';

type FormErrors = Partial<Record<RequiredField, string>>;

const FIELD_ORDER: RequiredField[] = [
  'callsign',
  'firstName',
  'phone',
  'email',
  'recipientName',
  'recipientPhone',
  'settlement',
  'address',
];

const validateForm = (form: CheckoutForm): FormErrors => {
  const errors: FormErrors = {};

  if (!form.callsign.trim()) {
    errors.callsign = 'Вкажіть позивний';
  }

  if (!form.firstName.trim()) {
    errors.firstName = "Вкажіть ім'я";
  }

  const phoneDigits = form.phone.replace(/\D/g, '');
  if (!form.phone.trim()) {
    errors.phone = 'Вкажіть номер телефону';
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Введіть коректний номер телефону';
  }

  if (!form.email.trim()) {
    errors.email = 'Вкажіть E-Mail';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Введіть коректний E-Mail';
  }

  if (form.recipientType === 'other') {
    if (!form.recipientName.trim()) {
      errors.recipientName = "Вкажіть ім'я отримувача";
    }

    if (!form.recipientPhone.trim()) {
      errors.recipientPhone = 'Вкажіть номер телефону отримувача';
    } else if (form.recipientPhone.replace(/\D/g, '').length < 10) {
      errors.recipientPhone = 'Введіть коректний номер телефону';
    }
  }

  if (form.delivery !== 'pickup') {
    if (!form.settlement) {
      errors.settlement = 'Оберіть населений пункт';
    }

    if (!form.address.trim()) {
      errors.address =
        form.delivery === 'courier'
          ? 'Вкажіть адресу доставки'
          : 'Вкажіть відділення або поштомат';
    }
  }

  return errors;
};

const createDemoItems = (): CartItem[] => [
  { ...PRODUCT_CART_ITEM, id: 'demo-ks4034-1', quantity: 1 },
  { ...PRODUCT_CART_ITEM, id: 'demo-ks4034-2', quantity: 1 },
];

const cardClass = 'border-2 border-black bg-my-white shadow-[4px_4px_0_0_#000]';

const fieldBaseClass =
  'w-full bg-my-white px-4 text-[15px] text-black placeholder:text-[#8a8a8a] shadow-[4px_4px_0_0_#000] outline-none transition-shadow focus:shadow-[6px_6px_0_0_#000]';

const inputClass = (invalid = false) =>
  `h-14 border-2 ${invalid ? 'border-[#d32f2f]' : 'border-black'} ${fieldBaseClass}`;

const textareaClass = (invalid = false) =>
  `min-h-[96px] resize-y border-2 py-3 leading-snug ${
    invalid ? 'border-[#d32f2f]' : 'border-black'
  } ${fieldBaseClass}`;

const selectClass = (invalid = false, empty = false) =>
  `h-14 appearance-none border-2 pr-10 ${
    invalid ? 'border-[#d32f2f]' : 'border-black'
  } ${empty ? 'text-[#8a8a8a]' : ''} ${fieldBaseClass}`;

const FieldError = ({ id, message }: { id: string; message?: string }) => {
  if (!message) return null;

  return (
    <p id={id} className="mt-1.5 text-[13px] leading-tight text-[#c62828]">
      {message}
    </p>
  );
};

const CheckoutBreadcrumb = () => (
  <nav
    aria-label="Навігація"
    className="mb-6 flex items-center gap-2 text-[20px] font-bold leading-none"
  >
    <Link to="/" aria-label="На головну" className="shrink-0">
      <img src={homeIcon} alt="" className="size-10" />
    </Link>
    <img src={arrowIcon} alt="" className="size-5 shrink-0" />
    <Link to="/cart" className="hover:underline">
      Кошик
    </Link>
    <img src={arrowIcon} alt="" className="size-5 shrink-0" />
    <span aria-current="page">Оформлення замовлення</span>
  </nav>
);

const CheckoutHeading = () => (
  <div className="mb-7 flex items-center gap-3">
    <img src={cartIcon} alt="" className="size-9 shrink-0" />
    <h1 className="text-[32px] font-bold leading-none">
      Оформлення замовлення
    </h1>
  </div>
);

type PlacedOrder = {
  number: string;
  total: number;
  payment: PaymentType;
  delivery: DeliveryType;
  email: string;
};

const OrderSuccess = ({ order }: { order: PlacedOrder }) => {
  const delivery = DELIVERY_OPTIONS.find((item) => item.id === order.delivery);
  const payment = PAYMENT_OPTIONS.find((item) => item.id === order.payment);

  return (
    <div className={`${cardClass} flex flex-col items-start p-8`}>
      <span className="flex size-16 items-center justify-center rounded-full border-2 border-black bg-badge-new text-black shadow-[4px_4px_0_0_#000]">
        <Icon name="check" className="size-8" />
      </span>

      <h2 className="mt-5 text-[28px] font-bold leading-tight">
        Дякуємо! Замовлення оформлено
      </h2>
      <p className="mt-3 text-[16px] leading-relaxed text-[#555]">
        Номер замовлення: <strong className="text-black">{order.number}</strong>
        . Підтвердження надіслано на{' '}
        <strong className="text-black">{order.email}</strong>. Наш менеджер
        зв&apos;яжеться з вами найближчим часом.
      </p>

      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[16px]">
        <dt className="text-[#555]">Сума до сплати:</dt>
        <dd className="font-bold">{formatUah(order.total)}</dd>
        <dt className="text-[#555]">Оплата:</dt>
        <dd className="font-medium">{payment?.label}</dd>
        <dt className="text-[#555]">Доставка:</dt>
        <dd className="font-medium">
          {delivery?.lines.join(' ')}
          {order.delivery === 'pickup' ? ` — ${STORE_ADDRESS}` : ''}
        </dd>
      </dl>

      <Link
        to="/"
        className="mt-7 flex h-12 items-center justify-center border-2 border-black bg-my-dot-pink px-7 text-[17px] font-bold text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      >
        Повернутися до покупок
      </Link>
    </div>
  );
};

const TermsDialog = ({ onClose }: { onClose: () => void }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby="terms-title"
    onClick={onClose}
  >
    <div
      className="w-full max-w-[560px] border-2 border-black bg-my-white p-6 font-['Onest'] text-black shadow-[6px_6px_0_0_#000]"
      onClick={(event) => event.stopPropagation()}
    >
      <h2 id="terms-title" className="text-[24px] font-bold leading-tight">
        Умови користування
      </h2>
      <p className="mt-4 text-[15px] leading-relaxed text-[#444]">
        Оформлюючи замовлення, ви погоджуєтесь на обробку контактних даних для
        підтвердження, доставки та оплати замовлення.
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-[#444]">
        Наш менеджер може зв&apos;язатися з вами для уточнення деталей
        доставки. Гарантія та умови повернення діють відповідно до умов
        магазину SQUAD ROBOTS.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 h-11 border-2 border-black bg-my-dot-pink px-6 text-[16px] font-bold text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      >
        Зрозуміло
      </button>
    </div>
  </div>
);

const EmptyCheckout = () => (
  <div className={`${cardClass} flex flex-col items-center px-8 py-14 text-center`}>
    <img src={cartIcon} alt="" className="size-14" />
    <h2 className="mt-4 text-[26px] font-bold leading-tight">
      Немає товарів для оформлення
    </h2>
    <p className="mt-2 max-w-[520px] text-[16px] leading-snug text-[#555]">
      Додайте товари до кошика, і ми повернемо вас до оформлення замовлення.
    </p>
    <Link
      to="/category/1"
      className="mt-6 flex h-12 items-center justify-center border-2 border-black bg-my-dot-pink px-7 text-[18px] font-bold text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
    >
      Перейти до каталогу
    </Link>
  </div>
);

export const PaymentPage = () => {
  const {
    items: cartItems,
    isPristine,
    setQuantity: setCartQuantity,
    removeItem: removeCartItem,
    clearCart,
  } = useCart();
  const location = useLocation();
  const fromCart = Boolean(
    (location.state as { fromCart?: boolean } | null)?.fromCart
  );

  // A direct visit to /payment shows the two-item preview from the design.
  // When the customer comes from the cart (or has already changed it), the
  // real cart contents are used instead.
  const useDemoItems =
    !fromCart &&
    isPristine &&
    cartItems.length === 1 &&
    cartItems[0].quantity === 1;

  const [demoItems, setDemoItems] = useState<CartItem[]>(createDemoItems);
  const [form, setForm] = useState<CheckoutForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const items = useDemoItems ? demoItems : cartItems;

  const selectedDelivery =
    DELIVERY_OPTIONS.find((option) => option.id === form.delivery) ??
    DELIVERY_OPTIONS[2];
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryPrice = selectedDelivery.price;
  const total = subtotal + deliveryPrice;

  const updateField = <K extends keyof CheckoutForm>(
    field: K,
    value: CheckoutForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => {
      if (!(field in prev)) return prev;

      const next = { ...prev };
      delete next[field as RequiredField];
      return next;
    });
  };

  const handleTextChange =
    (field: TextField) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      updateField(field, event.target.value);
    };

  const handleDecrease = (item: CartItem) => {
    if (useDemoItems) {
      setDemoItems((prev) =>
        item.quantity <= 1
          ? prev.filter((entry) => entry.id !== item.id)
          : prev.map((entry) =>
              entry.id === item.id
                ? { ...entry, quantity: entry.quantity - 1 }
                : entry
            )
      );
      return;
    }

    if (item.quantity <= 1) {
      removeCartItem(item.id);
      return;
    }

    setCartQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = (item: CartItem) => {
    if (useDemoItems) {
      setDemoItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        )
      );
      return;
    }

    setCartQuantity(item.id, item.quantity + 1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!items.length) return;

    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);

    if (firstInvalid) {
      const element = document.getElementById(firstInvalid);
      element?.focus();
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setPlacedOrder({
      number: `SR-${String(Date.now()).slice(-6)}`,
      total,
      payment: form.payment,
      delivery: form.delivery,
      email: form.email.trim(),
    });

    if (!useDemoItems) {
      clearCart();
    }
  };

  if (placedOrder) {
    return (
      <section className="mx-auto mt-12 w-360 px-20 pb-24 font-['Onest'] text-black">
        <CheckoutBreadcrumb />
        <CheckoutHeading />
        <OrderSuccess order={placedOrder} />
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto mt-12 w-360 px-20 pb-24 font-['Onest'] text-black">
        <CheckoutBreadcrumb />
        <CheckoutHeading />
        <EmptyCheckout />
      </section>
    );
  }

  return (
    <section className="mx-auto mt-12 w-360 px-20 pb-24 font-['Onest'] text-black">
      <CheckoutBreadcrumb />
      <CheckoutHeading />

      <form
        id="checkout-form"
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-[minmax(0,1fr)_410px] items-start gap-6"
      >
        <div className="flex flex-col gap-5">
          {/* 1. Contact details */}
          <section className={`${cardClass} p-6`}>
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-[18px] font-bold leading-none">
                1. Контактні дані
              </h2>
              <p className="text-right text-[13px] leading-none text-[#7a7a7a]">
                Вхід / реєстрація для оформлення замовлення
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
              <RadioOption
                name="customerType"
                value="new"
                checked={form.customerType === 'new'}
                onChange={() => updateField('customerType', 'new')}
                label="Новий клієнт"
              />
              <RadioOption
                name="customerType"
                value="returning"
                checked={form.customerType === 'returning'}
                onChange={() => updateField('customerType', 'returning')}
                label="Постійний клієнт"
              />
              <CheckboxOption
                name="createAccount"
                checked={form.createAccount}
                onChange={(event) =>
                  updateField('createAccount', event.target.checked)
                }
                label="Створити акаунт"
                containerClassName="ms-2"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <input
                  id="callsign"
                  name="callsign"
                  type="text"
                  autoComplete="off"
                  placeholder="Позивний"
                  aria-label="Позивний"
                  value={form.callsign}
                  onChange={handleTextChange('callsign')}
                  aria-invalid={Boolean(errors.callsign)}
                  aria-describedby={
                    errors.callsign ? 'callsign-error' : undefined
                  }
                  className={inputClass(Boolean(errors.callsign))}
                />
                <FieldError id="callsign-error" message={errors.callsign} />
              </div>

              <div>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="name"
                  placeholder="Ім'я"
                  aria-label="Ім'я"
                  value={form.firstName}
                  onChange={handleTextChange('firstName')}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={
                    errors.firstName ? 'firstName-error' : undefined
                  }
                  className={inputClass(Boolean(errors.firstName))}
                />
                <FieldError id="firstName-error" message={errors.firstName} />
              </div>

              <div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Номер телефону"
                  aria-label="Номер телефону"
                  value={form.phone}
                  onChange={handleTextChange('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={inputClass(Boolean(errors.phone))}
                />
                <FieldError id="phone-error" message={errors.phone} />
              </div>

              <div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="E-Mail"
                  aria-label="E-Mail"
                  value={form.email}
                  onChange={handleTextChange('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>
          </section>

          {/* 2. Recipient */}
          <section className={`${cardClass} p-6`}>
            <h2 className="text-[18px] font-bold leading-none">
              2. Отримувач
            </h2>

            <div className="mt-5 flex items-center gap-10">
              <RadioOption
                name="recipientType"
                value="self"
                checked={form.recipientType === 'self'}
                onChange={() => updateField('recipientType', 'self')}
                label="Я"
              />
              <RadioOption
                name="recipientType"
                value="other"
                checked={form.recipientType === 'other'}
                onChange={() => updateField('recipientType', 'other')}
                label="Інша людина"
              />
            </div>

            {form.recipientType === 'other' && (
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <input
                    id="recipientName"
                    name="recipientName"
                    type="text"
                    autoComplete="name"
                    placeholder="Ім'я отримувача"
                    aria-label="Ім'я отримувача"
                    value={form.recipientName}
                    onChange={handleTextChange('recipientName')}
                    aria-invalid={Boolean(errors.recipientName)}
                    aria-describedby={
                      errors.recipientName ? 'recipientName-error' : undefined
                    }
                    className={inputClass(Boolean(errors.recipientName))}
                  />
                  <FieldError
                    id="recipientName-error"
                    message={errors.recipientName}
                  />
                </div>

                <div>
                  <input
                    id="recipientPhone"
                    name="recipientPhone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Номер телефону отримувача"
                    aria-label="Номер телефону отримувача"
                    value={form.recipientPhone}
                    onChange={handleTextChange('recipientPhone')}
                    aria-invalid={Boolean(errors.recipientPhone)}
                    aria-describedby={
                      errors.recipientPhone
                        ? 'recipientPhone-error'
                        : undefined
                    }
                    className={inputClass(Boolean(errors.recipientPhone))}
                  />
                  <FieldError
                    id="recipientPhone-error"
                    message={errors.recipientPhone}
                  />
                </div>
              </div>
            )}

            <div className="mt-4">
              <CheckboxOption
                name="noCallback"
                checked={form.noCallback}
                onChange={(event) =>
                  updateField('noCallback', event.target.checked)
                }
                label="Мені можна не передзвонювати для оформлення замовлення"
              />
            </div>
          </section>

          {/* 3. Delivery */}
          <section className={`${cardClass} p-6`}>
            <h2 className="text-[18px] font-bold leading-none">3. Доставка</h2>

            <div className="mt-5 grid grid-cols-4 gap-3.5">
              {DELIVERY_OPTIONS.map((option) => {
                const isSelected = form.delivery === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => updateField('delivery', option.id)}
                    className={`flex h-15 flex-col items-center justify-center border-2 border-black px-2 text-center text-[15px] leading-[1.2] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${
                      isSelected
                        ? 'bg-my-dot-orange font-semibold shadow-[4px_4px_0_0_#000]'
                        : 'bg-my-white font-medium shadow-[3px_3px_0_0_#000] hover:bg-my-background'
                    }`}
                  >
                    {option.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </button>
                );
              })}
            </div>

            {form.delivery === 'pickup' ? (
              <div className="mt-4 border-2 border-black bg-my-background/50 px-4 py-3 text-[15px] leading-snug">
                <span className="font-bold">Адреса магазину:</span>{' '}
                {STORE_ADDRESS}. Самовивіз безкоштовний.
              </div>
            ) : (
              <>
                <div className="mt-4">
                  <div className="relative">
                    <select
                      id="settlement"
                      name="settlement"
                      aria-label="Населений пункт"
                      value={form.settlement}
                      onChange={handleTextChange('settlement')}
                      aria-invalid={Boolean(errors.settlement)}
                      aria-describedby={
                        errors.settlement ? 'settlement-error' : undefined
                      }
                      className={selectClass(
                        Boolean(errors.settlement),
                        !form.settlement
                      )}
                    >
                      <option value="" disabled>
                        Населений пункт
                      </option>
                      {CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevronDown"
                      className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2"
                    />
                  </div>
                  <FieldError
                    id="settlement-error"
                    message={errors.settlement}
                  />
                </div>

                <div className="mt-4">
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder={selectedDelivery.addressPlaceholder}
                    aria-label={selectedDelivery.addressPlaceholder}
                    value={form.address}
                    onChange={handleTextChange('address')}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? 'address-error' : undefined
                    }
                    className={inputClass(Boolean(errors.address))}
                  />
                  <FieldError id="address-error" message={errors.address} />
                </div>

                <div className="mt-4">
                  <textarea
                    id="courierComment"
                    name="courierComment"
                    rows={3}
                    placeholder={selectedDelivery.commentPlaceholder}
                    aria-label={selectedDelivery.commentPlaceholder}
                    value={form.courierComment}
                    onChange={handleTextChange('courierComment')}
                    className={textareaClass()}
                  />
                </div>
              </>
            )}
          </section>

          {/* 4. Payment */}
          <section className={`${cardClass} p-6`}>
            <h2 className="text-[18px] font-bold leading-none">4. Оплата</h2>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {PAYMENT_OPTIONS.map((option) => {
                const isSelected = form.payment === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => updateField('payment', option.id)}
                    className={`flex h-13 items-center justify-center border-2 border-black px-3 text-center text-[15px] leading-none transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${
                      isSelected
                        ? 'bg-my-dot-orange font-semibold shadow-[4px_4px_0_0_#000]'
                        : 'bg-my-white font-medium shadow-[3px_3px_0_0_#000] hover:bg-my-background'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. Order comment */}
          <section className={`${cardClass} p-6`}>
            <h2 className="text-[18px] font-bold leading-none">
              5. Додати коментар до замовлення
            </h2>
            <textarea
              id="orderComment"
              name="orderComment"
              rows={3}
              placeholder="Коментар до замовлення"
              aria-label="Коментар до замовлення"
              value={form.orderComment}
              onChange={handleTextChange('orderComment')}
              className={`${textareaClass()} mt-5 min-h-[104px]`}
            />
          </section>
        </div>

        {/* Order summary */}
        <aside
          aria-label="Ваше замовлення"
          className={`${cardClass} px-5 pb-6 pt-9`}
        >
          {items.map((item, index) => (
            <div key={item.id} className={index === 0 ? '' : 'mt-9'}>
              <div className="flex gap-4">
                <div className="size-19 shrink-0 border border-black/70 bg-my-white p-1">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="size-full object-contain"
                    />
                  )}
                </div>
                <h3 className="pt-0.5 text-[15px] font-medium leading-[1.4]">
                  {item.title}
                </h3>
              </div>

              <div className="mt-9 flex items-end justify-between gap-4">
                <QuantityControl
                  quantity={item.quantity}
                  onDecrease={() => handleDecrease(item)}
                  onIncrease={() => handleIncrease(item)}
                />

                <div className="flex flex-col items-end gap-1 leading-none">
                  {item.oldPrice !== undefined && (
                    <span className="text-[13px] text-[#8c8c8c] line-through">
                      {formatUah(item.oldPrice)}
                    </span>
                  )}
                  <span className="text-[18px] font-bold">
                    {formatUah(item.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <dl className="mt-6 flex flex-col gap-4 text-[15px] leading-none">
            <div className="flex items-baseline justify-between gap-4">
              <dt>Товарів на суму:</dt>
              <dd className="whitespace-nowrap font-medium">
                {formatUah(subtotal)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt>Доставка:</dt>
              <dd className="whitespace-nowrap font-medium">
                {deliveryPrice === 0 ? 'Безкоштовно' : formatUah(deliveryPrice)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 text-[16px] font-bold">
              <dt>Всього до сплати:</dt>
              <dd className="whitespace-nowrap text-[20px]">
                {formatUah(total)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            form="checkout-form"
            className="mt-7 flex h-13 w-full items-center justify-center border-2 border-black bg-my-dot-pink px-3 text-center text-[16px] font-bold leading-none text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Оформити замовлення
          </button>

          <p className="mt-7 text-center text-[13px] leading-[1.4] text-black">
            Підтверджуючи замовлення, я приймаю умови{' '}
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="text-my-dot-pink underline decoration-1 underline-offset-2 transition-colors hover:text-[#6f22d6]"
            >
              угоди користувача
            </button>
          </p>
        </aside>
      </form>

      {isTermsOpen && <TermsDialog onClose={() => setIsTermsOpen(false)} />}
    </section>
  );
};
