import {
  Typography,
  type TypographyColor,
  type TypographyVariant,
  vars,
} from '@sehee-design/react';
import type * as React from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type Props = React.ComponentProps<typeof Typography>;

const variantNames = {
  h1: true,
  h2: true,
  h3: true,
  h4: true,
  h5: true,
  h6: true,
  p: true,
  small: true,
  caption: true,
} satisfies Record<TypographyVariant, true>;

const colorNames = {
  default: true,
  dim: true,
  danger: true,
} satisfies Record<TypographyColor, true>;

const tagNames = {
  h1: true,
  h2: true,
  h3: true,
  h4: true,
  h5: true,
  h6: true,
  p: true,
  span: true,
  strong: true,
  time: true,
} satisfies Record<NonNullable<Props['as']>, true>;

const variants = Object.keys(variantNames) as TypographyVariant[];
const colors = Object.keys(colorNames) as TypographyColor[];

const row: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.md,
};

const column: React.CSSProperties = {
  display: 'grid',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const TypographyExample = () => (
  <>
    <div style={column}>
      {variants.map((variant) => (
        <Typography key={variant} variant={variant}>
          {variant} · 다람쥐 헌 쳇바퀴에 타고파
        </Typography>
      ))}
    </div>
    <Typography variant="h4" as="h2">
      h2 태그, h4 모양
    </Typography>
    <div style={row}>
      <Typography as="strong" variant="small">
        작성자
      </Typography>
      <Typography variant="small">글 3개</Typography>
      <Typography as="time" dateTime="2026-12-28" variant="caption" color="dim">
        2026. 12. 28.
      </Typography>
    </div>
    <div style={column}>
      {colors.map((color) => (
        <Typography key={color} color={color}>
          {color} · 제목을 입력해 주세요.
        </Typography>
      ))}
    </div>
  </>
);

export default TypographyExample;

export const meta: PageMeta = {
  propTables: [
    {
      title: 'Typography',
      rows: defineProps<Props>()([
        {
          name: 'variant',
          type: unionType(variants),
          defaultValue: "'p'",
          description:
            '글자 모양이에요. small은 fontSize.sm, caption은 fontSize.xs예요.',
        },
        {
          name: 'as',
          type: unionType(Object.keys(tagNames)),
          description:
            '그릴 요소예요. 없으면 variant와 같은 태그를 쓰고, small·caption은 span을 써요. strong은 variant와 상관없이 굵게 보여요.',
        },
        {
          name: 'color',
          type: unionType(colors),
          description:
            '글자색이에요. 없으면 부모의 색을 따라요. dim은 textDim, danger는 danger 토큰이에요.',
        },
        {
          name: 'dateTime',
          type: 'string',
          description: 'as가 time일 때만 받아요. 기계가 읽는 날짜를 넣어요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
  ],
  a11y: {
    keyboard: [
      {
        text: '조작하는 요소가 없어 키보드 동작이 없어요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'variant가 h1~h6이면 실제 제목 태그가 렌더링돼요(typography.test.tsx가 검사). 제목 순서는 사용하는 쪽에서 as로 맞춰요.',
        level: 'auto',
      },
    ],
    contrast: [
      {
        text: 'text·textDim·danger 글자의 bg·surface 대비는 color.test.ts가 검사해요(tokens 페이지 참고).',
        level: 'auto',
      },
    ],
  },
};
