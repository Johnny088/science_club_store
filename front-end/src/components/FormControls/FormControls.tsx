import type { InputHTMLAttributes, ReactNode } from 'react';
import { Icon } from '@/components/Icon';

type OptionProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: ReactNode;
  containerClassName?: string;
};

const focusRing =
  'peer-focus-visible:ring-2 peer-focus-visible:ring-my-dot-pink peer-focus-visible:ring-offset-2';

export const RadioOption = ({
  label,
  containerClassName = '',
  ...inputProps
}: OptionProps) => (
  <label
    className={`flex w-fit cursor-pointer items-center gap-2.5 text-[15px] leading-none text-black ${containerClassName}`}
  >
    <input type="radio" className="peer sr-only" {...inputProps} />
    <span
      className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-black bg-my-white transition-colors peer-checked:[&>span]:opacity-100 ${focusRing}`}
    >
      <span className="size-2.5 rounded-full bg-black opacity-0 transition-opacity" />
    </span>
    <span>{label}</span>
  </label>
);

export const CheckboxOption = ({
  label,
  containerClassName = '',
  ...inputProps
}: OptionProps) => (
  <label
    className={`flex w-fit cursor-pointer items-center gap-2.5 text-[15px] leading-tight text-black ${containerClassName}`}
  >
    <input type="checkbox" className="peer sr-only" {...inputProps} />
    <span
      className={`flex size-5 shrink-0 items-center justify-center border-2 border-black bg-my-white text-my-white transition-colors peer-checked:bg-buttons-bg peer-checked:[&>svg]:opacity-100 ${focusRing}`}
    >
      <Icon name="check" className="size-3.5 opacity-0 transition-opacity" />
    </span>
    <span>{label}</span>
  </label>
);
