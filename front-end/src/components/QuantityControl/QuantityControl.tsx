import { Icon } from '@/components/Icon';

type QuantityControlProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  size?: 'sm' | 'md';
  className?: string;
};

const CIRCLE_SIZE = {
  sm: 'size-5 border',
  md: 'size-6 border-2',
} as const;

const ICON_SIZE = {
  sm: 'size-3',
  md: 'size-3.5',
} as const;

export const QuantityControl = ({
  quantity,
  onDecrease,
  onIncrease,
  size = 'md',
  className = '',
}: QuantityControlProps) => {
  const circleClass = `flex shrink-0 items-center justify-center rounded-full border-black bg-my-white leading-none transition-colors hover:bg-my-dot-orange ${CIRCLE_SIZE[size]}`;

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`}
      role="group"
      aria-label="Кількість товару"
    >
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Зменшити кількість"
        className={`${circleClass} active:bg-my-background`}
      >
        <Icon name="minus" className={ICON_SIZE[size]} />
      </button>

      <span
        aria-live="polite"
        className={`flex shrink-0 items-center justify-center rounded-full border-black bg-my-white text-[14px] font-bold leading-none ${CIRCLE_SIZE[size]}`}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        aria-label="Збільшити кількість"
        className={`${circleClass} active:bg-my-background`}
      >
        <Icon name="plus" className={ICON_SIZE[size]} />
      </button>
    </div>
  );
};
