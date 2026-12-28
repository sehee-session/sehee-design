import * as React from 'react';

export type ImageProps = Omit<React.ComponentProps<'img'>, 'src'> & {
  src?: string | null;
  fallbackSrc?: string;
};

const reloadIfBroken = (image: HTMLImageElement) => {
  if (!image.complete || image.naturalWidth !== 0) return;
  const name = image.getAttribute('src') ? 'src' : 'srcset';
  const value = image.getAttribute(name);
  if (value) image.setAttribute(name, value);
};

export const Image = ({
  ref,
  src,
  fallbackSrc,
  srcSet,
  sizes,
  alt,
  onError,
  ...props
}: ImageProps) => {
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [failed, setFailed] = React.useState<{
    src: ImageProps['src'];
    srcSet: ImageProps['srcSet'];
  }>();

  const hasFailed =
    failed !== undefined && failed.src === src && failed.srcSet === srcSet;

  if (failed && !hasFailed) setFailed(undefined);

  const useFallback = Boolean(fallbackSrc) && (hasFailed || (!src && !srcSet));

  React.useImperativeHandle(ref, () => imageRef.current!, []);

  React.useEffect(() => {
    reloadIfBroken(imageRef.current!);
  }, []);

  return (
    <img
      {...props}
      ref={imageRef}
      src={(useFallback ? fallbackSrc : src) || undefined}
      srcSet={useFallback ? undefined : srcSet}
      sizes={useFallback ? undefined : sizes}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        setFailed({ src, srcSet });
      }}
    />
  );
};
