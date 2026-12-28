import type { SVGProps } from 'react';
import { ICON_MAP } from './icons';
import type { IconName } from './icons';

export type IconProps = Omit<
  SVGProps<SVGSVGElement>,
  'name' | 'fill' | 'stroke'
> & {
  name: IconName;
  /** Main body color of the icon. Overrides the icon's default fill. */
  fill?: string;
  /** Outline color of the icon. Overrides the icon's default stroke. */
  stroke?: string;
};

export const Icon = ({
  name,
  fill,
  stroke,
  className,
  ...rest
}: IconProps) => {
  const definition = ICON_MAP[name];

  return (
    <svg
      viewBox={definition.viewBox}
      className={className}
      fill="none"
      aria-hidden="true"
      {...rest}
    >
      {definition.render({
        fill: fill ?? definition.defaultFill,
        stroke: stroke ?? definition.defaultStroke,
      })}
    </svg>
  );
};

export type { IconName };
