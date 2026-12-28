import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { Card, Typography } from '../index';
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

  it('태그에 맞는 요소 타입의 ref를 받는다', () => {
    const time = React.createRef<HTMLTimeElement>();
    const span = React.createRef<HTMLSpanElement>();
    render(
      <>
        <Typography as="time" ref={time}>
          날짜
        </Typography>
        <Typography as="span" ref={span}>
          작성자
        </Typography>
      </>,
    );

    expect(time.current).toBe(screen.getByText('날짜'));
    expect(span.current).toBe(screen.getByText('작성자'));
  });

  it('dateTime 타입은 as가 time일 때만 받는다', () => {
    type Props = React.ComponentProps<typeof Typography>;
    type TitleProps = React.ComponentProps<typeof Card.Title>;
    type DescriptionProps = React.ComponentProps<typeof Card.Description>;

    expectTypeOf<{ as: 'time'; dateTime: string }>().toExtend<Props>();
    expectTypeOf<{ as: 'time'; dateTime: string }>().toExtend<TitleProps>();
    expectTypeOf<{ dateTime: string }>().not.toExtend<Props>();
    expectTypeOf<{ as: 'span'; dateTime: string }>().not.toExtend<Props>();
    expectTypeOf<{ dateTime: string }>().not.toExtend<TitleProps>();
    expectTypeOf<{ dateTime: string }>().not.toExtend<DescriptionProps>();
  });

  it('Card.Title as time은 dateTime을 전달한다', () => {
    render(
      <Card.Title as="time" dateTime="2026-12-28">
        time
      </Card.Title>,
    );

    expect(screen.getByText('time')).toHaveAttribute('datetime', '2026-12-28');
  });

  it('Card.Title에 as={undefined}를 줘도 h2로 그린다', () => {
    render(<Card.Title as={undefined}>제목</Card.Title>);

    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
