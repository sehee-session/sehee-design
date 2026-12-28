import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Button, Icon, type IconName } from '../index';
import * as styles from './icon.css';

const allNames: Record<IconName, true> = {
  close: true,
  sun: true,
  moon: true,
  monitor: true,
  expand: true,
  check: true,
  info: true,
  success: true,
  error: true,
  warning: true,
  prev: true,
  next: true,
  up: true,
  down: true,
  sort: true,
  save: true,
  write: true,
  edit: true,
  delete: true,
  preview: true,
  image: true,
  copy: true,
  copySuccess: true,
  bold: true,
  italic: true,
  lineThrough: true,
  code: true,
  link: true,
  ul: true,
  ol: true,
  table: true,
  settings: true,
  signOut: true,
  withdrawal: true,
  latest: true,
  series: true,
  story: true,
  empty: true,
};

const names = Object.keys(allNames) as IconName[];

const renderIcon = (ui: Parameters<typeof render>[0]) =>
  render(ui).container.querySelector('svg')!;

const Custom = (props: React.ComponentProps<'svg'>) => (
  <svg data-custom {...props}>
    <path d="M0 0h1" />
  </svg>
);

describe('Icon', () => {
  it.each(names)('%s 아이콘을 글자색으로 그린다', (name) => {
    const svg = renderIcon(<Icon icon={name} />);

    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).not.toBeEmptyDOMElement();
  });

  it('label이 없으면 스크린리더에서 숨긴다', () => {
    const svg = renderIcon(<Icon icon="close" />);

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
  });

  it('label이 있으면 그 이름의 그림으로 알린다', () => {
    render(<Icon icon="error" label="오류" />);

    expect(screen.getByRole('img', { name: '오류' })).not.toHaveAttribute(
      'aria-hidden',
    );
  });

  it('버튼 안의 아이콘은 버튼 이름에 섞이지 않는다', () => {
    render(
      <Button>
        <Icon icon="check" />
        저장
      </Button>,
    );

    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument();
  });

  it('size를 안 주면 기본 크기 클래스와 className을 함께 붙인다', () => {
    const svg = renderIcon(<Icon icon="close" className="extra" />);

    expect(svg).toHaveClass(styles.defaultIconSize, 'extra');
    expect(svg).not.toHaveClass(styles.iconSizes.md);
  });

  it('size="md"를 직접 주면 크기를 고정하는 클래스를 붙인다', () => {
    const svg = renderIcon(<Icon icon="close" size="md" />);

    expect(svg).toHaveClass(styles.iconSizes.md);
    expect(svg).not.toHaveClass(styles.defaultIconSize);
  });

  it('size에 맞는 클래스를 붙인다', () => {
    const svg = renderIcon(<Icon icon="close" size="lg" />);

    expect(svg).toHaveClass(styles.iconSizes.lg);
    expect(svg).not.toHaveAttribute('size');
  });

  it('다른 아이콘을 넘기면 같은 크기와 접근성 설정으로 그린다', () => {
    const svg = renderIcon(<Icon icon={Custom} size="sm" />);

    expect(svg).toHaveAttribute('data-custom');
    expect(svg).toHaveClass(styles.iconSizes.sm);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('viewBox');
  });

  it('다른 아이콘에도 label을 붙인다', () => {
    render(<Icon icon={Custom} label="하트" />);

    expect(screen.getByRole('img', { name: '하트' })).toHaveAttribute(
      'data-custom',
    );
  });

  it('ref로 svg 요소를 받는다', () => {
    const ref = React.createRef<SVGSVGElement>();
    const svg = renderIcon(<Icon icon="close" ref={ref} />);

    expect(ref.current).toBe(svg);
  });
});

const extent = (svg: SVGSVGElement) => {
  const xs: number[] = [];
  const ys: number[] = [];
  const add = (x: number, y: number) => {
    xs.push(x);
    ys.push(y);
  };

  svg.querySelectorAll('rect').forEach((rect) => {
    const [x, y, width, height] = ['x', 'y', 'width', 'height'].map((name) =>
      Number(rect.getAttribute(name)),
    );
    add(x!, y!);
    add(x! + width!, y! + height!);
  });

  svg.querySelectorAll('circle').forEach((circle) => {
    const [cx, cy, r] = ['cx', 'cy', 'r'].map((name) =>
      Number(circle.getAttribute(name)),
    );
    add(cx! - r!, cy! - r!);
    add(cx! + r!, cy! + r!);
  });

  svg.querySelectorAll('path').forEach((path) => {
    let x = 0;
    let y = 0;
    const commands = path.getAttribute('d')!.match(/[a-z][^a-z]*/gi)!;
    for (const command of commands) {
      const type = command[0]!;
      const values = (command.match(/-?(\d*\.\d+|\d+)/g) ?? []).map(Number);
      const relative = type === type.toLowerCase();
      const kind = type.toUpperCase();
      const step = { H: 1, V: 1, A: 7, C: 6, S: 4, Z: 1 }[kind] ?? 2;
      for (let i = 0; i < values.length; i += step) {
        const [endX, endY] = values.slice(i + step - 2, i + step);
        const last = values[i + step - 1]!;
        if (kind === 'H') x = relative ? x + last : last;
        else if (kind === 'V') y = relative ? y + last : last;
        else {
          x = relative ? x + endX! : endX!;
          y = relative ? y + endY! : endY!;
        }
        add(x, y);
      }
    }
  });

  const round = (value: number) => Math.round(value * 10) / 10;
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
    .map(round)
    .join(' ');
};

describe('아이콘 그림 영역', () => {
  it.each<[IconName, string]>([
    ['story', '4 2 20 22'],
    ['empty', '4 2 20 22'],
    ['copy', '4 2 20 22'],
    ['copySuccess', '4 2 20 22'],
    ['delete', '3 2 21 22'],
    ['info', '2 2 22 22'],
    ['success', '2 2 22 22'],
    ['error', '2 2 22 22'],
    ['save', '3 3 21 21'],
    ['image', '3 3 21 21'],
    ['table', '3 3 21 21'],
    ['signOut', '3 3 21 21'],
    ['check', '4 6 20 17'],
    ['prev', '4 5 20 19'],
    ['next', '4 5 20 19'],
    ['up', '5 4 19 20'],
    ['down', '5 4 19 20'],
    ['code', '2 6 22 18'],
    ['ul', '3 5 21 19'],
  ])('%s 아이콘은 %s 영역을 채운다', (name, area) => {
    expect(extent(renderIcon(<Icon icon={name} />))).toBe(area);
  });
});
