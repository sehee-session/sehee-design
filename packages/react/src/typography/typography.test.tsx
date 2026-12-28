import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Typography } from '../index';
import * as styles from './typography.css';

const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

describe('Typography', () => {
  it.each(headings)('variant %s이면 같은 제목 태그로 렌더링한다', (variant) => {
    render(<Typography variant={variant}>제목</Typography>);

    expect(
      screen.getByRole('heading', { level: Number(variant[1]) }),
    ).toHaveClass(styles.typographyVariants[variant]);
  });

  it('variant가 없으면 p 태그로 렌더링한다', () => {
    render(<Typography>본문</Typography>);

    const element = screen.getByText('본문');
    expect(element.tagName).toBe('P');
    expect(element).toHaveClass(styles.typographyVariants.p);
  });

  it('as로 태그만 바꾸고 모양은 variant를 따른다', () => {
    render(
      <Typography variant="h4" as="h2">
        제목
      </Typography>,
    );

    expect(screen.getByRole('heading', { level: 2 })).toHaveClass(
      styles.typographyVariants.h4,
    );
    expect(screen.queryByRole('heading', { level: 4 })).toBeNull();
  });

  it('as를 DOM 속성으로 내보내지 않는다', () => {
    render(
      <Typography variant="h4" as="h2">
        제목
      </Typography>,
    );

    expect(screen.getByRole('heading')).not.toHaveAttribute('as');
    expect(screen.getByRole('heading')).not.toHaveAttribute('variant');
  });

  it('className을 함께 붙이고 나머지 props를 전달한다', () => {
    render(
      <Typography variant="h1" className="extra" id="title">
        제목
      </Typography>,
    );

    const element = screen.getByRole('heading');
    expect(element).toHaveClass(styles.typographyVariants.h1, 'extra');
    expect(element).toHaveAttribute('id', 'title');
  });

  it('ref로 렌더링된 요소를 받는다', () => {
    const ref = React.createRef<HTMLParagraphElement>();
    render(<Typography ref={ref}>본문</Typography>);

    expect(ref.current).toBe(screen.getByText('본문'));
  });

  it.each(['small', 'caption'] as const)(
    'variant %s이면 span 태그로 렌더링한다',
    (variant) => {
      render(<Typography variant={variant}>작은 글자</Typography>);

      const element = screen.getByText('작은 글자');
      expect(element.tagName).toBe('SPAN');
      expect(element).toHaveClass(styles.typographyVariants[variant]);
    },
  );

  it.each(['span', 'strong'] as const)('as %s 태그로 렌더링한다', (as) => {
    render(<Typography as={as}>작성자</Typography>);

    expect(screen.getByText('작성자').tagName).toBe(as.toUpperCase());
  });

  it('as time이면 dateTime 속성을 전달한다', () => {
    render(
      <Typography as="time" dateTime="2026-12-28">
        2026. 12. 28.
      </Typography>,
    );

    const element = screen.getByText('2026. 12. 28.');
    expect(element.tagName).toBe('TIME');
    expect(element).toHaveAttribute('datetime', '2026-12-28');
  });

  it.each(['default', 'dim', 'danger'] as const)(
    'color %s 클래스를 붙이고 DOM 속성으로 내보내지 않는다',
    (color) => {
      render(<Typography color={color}>안내</Typography>);

      const element = screen.getByText('안내');
      expect(element).toHaveClass(styles.typographyColors[color]);
      expect(element).not.toHaveAttribute('color');
    },
  );

  it('color가 없으면 색 클래스를 붙이지 않는다', () => {
    render(<Typography>본문</Typography>);

    for (const className of Object.values(styles.typographyColors)) {
      expect(screen.getByText('본문')).not.toHaveClass(className);
    }
  });
});
