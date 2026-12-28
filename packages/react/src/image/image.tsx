import * as React from 'react';

export type ImageProps = Omit<React.ComponentProps<'img'>, 'src'> & {
  src?: string | null;
  fallbackSrc?: string;
};

const reloadIfBroken = (image: HTMLImageElement) => {
  const src = image.getAttribute('src');
  if (src && image.complete && image.naturalWidth === 0) {
    image.setAttribute('src', src);
  }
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
  const [failed, setFailed] = React.useState<{ src: ImageProps['src'] }>();

  if (failed && failed.src !== src) setFailed(undefined);

  const useFallback = Boolean(fallbackSrc) && (!src || failed?.src === src);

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
        setFailed({ src });
      }}
    />
  );
};
