import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Image } from './image';

const getImage = () => screen.getByTestId('image');

const mockLoaded = (naturalWidth: number, complete = true) => {
  vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(
    complete,
  );
  vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(
    naturalWidth,
  );
};

const mockBrokenBeforeMount = () => {
  mockLoaded(0);
  const setAttribute = HTMLImageElement.prototype.setAttribute;
  const reloaded: string[] = [];
  vi.spyOn(HTMLImageElement.prototype, 'setAttribute').mockImplementation(
    function (this: HTMLImageElement, name, value) {
      const isReload = name === 'src' && this.getAttribute('src') === value;
      setAttribute.call(this, name, value);
      if (!isReload) return;
      reloaded.push(value);
      queueMicrotask(() => fireEvent.error(this));
    },
  );
  return reloaded;
};

describe('Image', () => {
  it('src, alt, className, img 속성, ref를 받는다', () => {
    const ref = React.createRef<HTMLImageElement>();
    render(
      <Image
        ref={ref}
        data-testid="image"
        src="/a.png"
        alt="설명"
        className="extra"
        loading="lazy"
      />,
    );

    expect(getImage()).toHaveAttribute('src', '/a.png');
    expect(getImage()).toHaveAttribute('alt', '설명');
    expect(getImage()).toHaveAttribute('loading', 'lazy');
    expect(getImage()).toHaveClass('extra');
    expect(ref.current).toBe(getImage());
  });

  it.each([undefined, null, ''])('src가 %j이면 fallbackSrc를 쓴다', (src) => {
    render(
      <Image data-testid="image" src={src} fallbackSrc="/no.png" alt="" />,
    );

    expect(getImage()).toHaveAttribute('src', '/no.png');
  });

  it('깨지면 srcSet과 sizes를 빼고 fallbackSrc로 바꾼다', () => {
    render(
      <Image
        data-testid="image"
        src="/broken.png"
        srcSet="/broken@2x.png 2x"
        sizes="10rem"
        fallbackSrc="/no.png"
        alt="설명"
      />,
    );

    fireEvent.error(getImage());

    expect(getImage()).toHaveAttribute('src', '/no.png');
    expect(getImage()).not.toHaveAttribute('srcset');
    expect(getImage()).not.toHaveAttribute('sizes');
    expect(getImage()).toHaveAttribute('alt', '설명');
  });

  it('대체 이미지도 깨지면 더 바꾸지 않는다', () => {
    const onError = vi.fn();
    render(
      <Image
        data-testid="image"
        src="/broken.png"
        fallbackSrc="/no.png"
        alt=""
        onError={onError}
      />,
    );

    fireEvent.error(getImage());
    fireEvent.error(getImage());

    expect(getImage()).toHaveAttribute('src', '/no.png');
    expect(onError).toHaveBeenCalledTimes(2);
  });

  it('src가 바뀌면 다시 시도하고, 깨졌던 src로 돌아와도 다시 시도한다', () => {
    const view = (src: string) => (
      <Image data-testid="image" src={src} fallbackSrc="/no.png" alt="" />
    );
    const { rerender } = render(view('/a.png'));
    fireEvent.error(getImage());

    rerender(view('/b.png'));
    expect(getImage()).toHaveAttribute('src', '/b.png');

    rerender(view('/a.png'));
    expect(getImage()).toHaveAttribute('src', '/a.png');
  });

  it('src 없이 srcSet만 있으면 srcSet을 쓰고, 깨지면 fallbackSrc로 바꾼다', () => {
    render(
      <Image
        data-testid="image"
        srcSet="/a@2x.png 2x"
        fallbackSrc="/no.png"
        alt=""
      />,
    );

    expect(getImage()).toHaveAttribute('srcset', '/a@2x.png 2x');
    expect(getImage()).not.toHaveAttribute('src');

    fireEvent.error(getImage());

    expect(getImage()).toHaveAttribute('src', '/no.png');
    expect(getImage()).not.toHaveAttribute('srcset');
  });

  it('srcSet만 바뀌어도 다시 시도한다', () => {
    const view = (srcSet: string) => (
      <Image
        data-testid="image"
        src="/a.png"
        srcSet={srcSet}
        fallbackSrc="/no.png"
        alt=""
      />
    );
    const { rerender } = render(view('/a@2x.png 2x'));
    fireEvent.error(getImage());

    rerender(view('/b@2x.png 2x'));

    expect(getImage()).toHaveAttribute('src', '/a.png');
    expect(getImage()).toHaveAttribute('srcset', '/b@2x.png 2x');
  });

  it('마운트 전에 깨진 srcSet만 있는 이미지도 다시 불러온다', () => {
    mockLoaded(0);
    const setAttribute = vi.spyOn(HTMLImageElement.prototype, 'setAttribute');

    render(<Image srcSet="/broken@2x.png 2x" alt="" />);

    expect(
      setAttribute.mock.calls.filter(
        ([name]) => name.toLowerCase() === 'srcset',
      ),
    ).toHaveLength(2);
  });

  it('마운트 전에 깨진 이미지는 다시 불러와 대체 이미지로 바꾼다', async () => {
    const reloaded = mockBrokenBeforeMount();
    const onError = vi.fn();

    render(
      <Image
        data-testid="image"
        src="/broken.png"
        fallbackSrc="/no.png"
        alt=""
        onError={onError}
      />,
    );

    await vi.waitFor(() =>
      expect(getImage()).toHaveAttribute('src', '/no.png'),
    );
    expect(reloaded).toEqual(['/broken.png']);
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['불러온', 100, true],
    ['불러오는 중인', 0, false],
  ])('%s 이미지는 다시 불러오지 않는다', (_, naturalWidth, complete) => {
    mockLoaded(naturalWidth, complete);
    const setAttribute = vi.spyOn(HTMLImageElement.prototype, 'setAttribute');

    render(<Image src="/a.png" alt="" />);

    expect(
      setAttribute.mock.calls.filter(([name]) => name === 'src'),
    ).toHaveLength(1);
  });
});
