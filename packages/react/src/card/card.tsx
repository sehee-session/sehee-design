import type * as React from 'react';
import { Image, type ImageProps } from '../image/image';
import { Typography } from '../typography/typography';
import * as styles from './card.css';
import { join } from '../utils/join';

export type CardDirection = keyof typeof styles.rootDirections;

type RootProps = React.ComponentProps<'div'> & {
  direction?: CardDirection;
};

const Root = ({ direction = 'vertical', className, ...props }: RootProps) => (
  <div
    {...props}
    className={join(styles.rootDirections[direction], className)}
  />
);

const Thumbnail = ({ alt = '', className, ...props }: ImageProps) => (
  <Image {...props} alt={alt} className={join(styles.thumbnail, className)} />
);

const Content = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.content, className)} />
);

type TypographyProps = React.ComponentProps<typeof Typography>;

type TitleProps = TypographyProps extends infer Props
  ? Props extends unknown
    ? Omit<Props, 'variant'>
    : never
  : never;

const Title = ({ className, ...props }: TitleProps) => (
  <Typography
    {...(props.as === 'time' ? props : { ...props, as: props.as ?? 'h2' })}
    variant="h5"
    className={join(styles.title, className)}
  />
);

const Description = ({
  className,
  ...props
}: Omit<TypographyProps, 'variant' | 'as' | 'dateTime'>) => (
  <Typography
    {...props}
    variant="p"
    className={join(styles.description, className)}
  />
);

const Footer = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.footer, className)} />
);

const Actions = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.footer, styles.actions, className)} />
);

export const Card = {
  Root,
  Thumbnail,
  Content,
  Title,
  Description,
  Footer,
  Actions,
};
