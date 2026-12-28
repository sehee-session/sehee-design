import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { expectNoAxeViolations, openPage, rowNames } from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

test('image 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('image');
  expect(
    screen.getByRole('heading', { level: 1, name: 'image' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Image의 props 순서로 있다', () => {
  openPage('image');
  expect(rowNames(screen.getByRole('table', { name: 'props' }))).toEqual([
    'src',
    'fallbackSrc',
    'alt',
    'onError',
    'className',
  ]);
});

test('미리보기의 이미지는 모두 대체 텍스트가 있다', () => {
  openPage('image');
  const preview = screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview')!;
  expect(
    within(preview)
      .getAllByRole('img')
      .map((image) => image.getAttribute('alt')),
  ).toEqual(['불러온 이미지', '깨진 이미지', '주소 없는 이미지']);
});

test('image 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('image');
  await expectNoAxeViolations();
});
