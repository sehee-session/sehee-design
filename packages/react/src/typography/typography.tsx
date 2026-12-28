import type * as React from 'react';
import { typographyColors, typographyVariants } from './typography.css';
import { join } from '../utils/join';

export type TypographyVariant = keyof typeof typographyVariants;

export type TypographyColor = keyof typeof typographyColors;

type TypographyElement =
  Exclude<TypographyVariant, 'small' | 'caption'> | 'span' | 'strong' | 'time';

type CommonProps = Omit<React.ComponentProps<'p'>, 'color' | 'ref'> & {
  variant?: TypographyVariant;
  color?: TypographyColor;
  ref?: React.Ref<HTMLElement>;
};

type TypographyProps = CommonProps &
  (
    | {
        as: 'time';
        dateTime?: React.ComponentProps<'time'>['dateTime'];
      }
    | {
        as?: Exclude<TypographyElement, 'time'>;
        dateTime?: never;
      }
  );

const defaultElement = (variant: TypographyVariant) =>
  variant === 'small' || variant === 'caption' ? 'span' : variant;

export const Typography = ({
  variant = 'p',
  as,
  color,
  className,
  ...props
}: TypographyProps) => {
  const Tag = (as ?? defaultElement(variant)) as React.ElementType;

  return (
    <Tag
      {...props}
      className={join(
        typographyVariants[variant],
        color && typographyColors[color],
        className,
      )}
    />
  );
};
