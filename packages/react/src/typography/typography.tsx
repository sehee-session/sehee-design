import type * as React from 'react';
import { typographyColors, typographyVariants } from './typography.css';
import { join } from '../utils/join';

export type TypographyVariant = keyof typeof typographyVariants;

export type TypographyColor = keyof typeof typographyColors;

type TypographyElement =
  Exclude<TypographyVariant, 'small' | 'caption'> | 'span' | 'strong' | 'time';

type TypographyProps = Omit<React.ComponentProps<'p'>, 'color'> & {
  variant?: TypographyVariant;
  as?: TypographyElement;
  color?: TypographyColor;
  dateTime?: React.ComponentProps<'time'>['dateTime'];
};

const defaultElement = (variant: TypographyVariant) =>
  variant === 'small' || variant === 'caption' ? 'span' : variant;

export const Typography = ({
  variant = 'p',
  as,
  color,
  className,
  ...props
}: TypographyProps) => {
  const Tag = (as ?? defaultElement(variant)) as 'p';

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
