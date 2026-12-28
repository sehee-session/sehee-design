import { Image, vars } from '@sehee-design/react';
import type * as React from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type ImageProps = React.ComponentProps<typeof Image>;

const row: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.spacing.md,
};

const picture = (label: string, fill: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="${fill}"/><text x="80" y="50" font-size="14" text-anchor="middle" fill="#fff">${label}</text></svg>`,
  )}`;

const fallback = picture('no image', '#6b6b6b');
const broken = 'data:image/png;base64,broken';

const ImageExample = () => (
  <div style={row}>
    <Image
      src={picture('photo', '#4f7d74')}
      fallbackSrc={fallback}
      alt="불러온 이미지"
    />
    <Image src={broken} fallbackSrc={fallback} alt="깨진 이미지" />
    <Image src={null} fallbackSrc={fallback} alt="주소 없는 이미지" />
  </div>
);

export default ImageExample;

export const meta: PageMeta = {
  props: defineProps<ImageProps>()([
    {
      name: 'src',
      type: 'string | null',
      description:
        '이미지 주소예요. 없거나 null이고 srcSet도 없으면 fallbackSrc를 써요. src나 srcSet이 바뀌면 실패 상태를 초기화하고 다시 시도해요.',
    },
    {
      name: 'fallbackSrc',
      type: 'string',
      description:
        'src와 srcSet이 모두 없거나 이미지가 깨졌을 때 대신 보이는 이미지예요. 이때 srcSet과 sizes는 빼요. 이것도 깨지면 더 바꾸지 않아요.',
    },
    {
      name: 'alt',
      type: 'string',
      description:
        '대체 텍스트예요. 장식 이미지는 빈 문자열을 줘요. 대체 이미지로 바뀌어도 그대로예요.',
    },
    {
      name: 'onError',
      type: '(event: SyntheticEvent<HTMLImageElement>) => void',
      description:
        '이미지가 깨질 때 불려요. 화면이 준비되기 전에 깨진 이미지는 마운트할 때 같은 주소를 다시 불러와 한 번 더 확인해요.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'img에 붙어요. Image에는 기본 스타일이 없어요.',
    },
  ]),
  a11y: {
    keyboard: [
      {
        text: 'Image는 img 하나를 그려요. 포커스를 받지 않고 키보드 동작이 없어요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'alt는 그대로 img에 전달되고 대체 이미지로 바뀌어도 남아요. image.test.tsx가 검사해요. alt를 알맞게 주는 일은 사용하는 쪽의 책임이에요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 image-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요.',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'Image는 색을 그리지 않아요. 이미지 안 글자의 대비는 이미지를 준비하는 쪽이 확인해요.',
        level: 'manual',
      },
    ],
  },
};
