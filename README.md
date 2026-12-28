# sehee-design

개인 디자인 시스템이에요. 특정 프레임워크에 묶이지 않도록 만들었어요.

문서 사이트: https://sehee-session.github.io/sehee-design/

## 설치

```bash
pnpm add @sehee-design/react react react-dom
```

React 19 이상이 필요해요.

## 사용

CSS 두 개를 앱 진입점에서 한 번 불러와요. 빠지면 컴포넌트가 스타일 없이 나와요.

```tsx
import '@sehee-design/react/styles.css';
import '@sehee-design/react/global.css';
import { Button, Input } from '@sehee-design/react';

export const Example = () => (
  <>
    <Input aria-label="이름" placeholder="이름" />
    <Button variant="primary" size="md">
      저장
    </Button>
  </>
);
```

토스트, 확인 창, 다크 모드, 토큰 사용법은 [`@sehee-design/react` README](packages/react/README.md)를 봐 주세요.

## 패키지

| 패키지 | 설명 |
| --- | --- |
| [`@sehee-design/react`](packages/react) | React 컴포넌트 |
| [`@sehee-design/tokens`](packages/tokens) | 색, 크기, 그림자 같은 디자인 토큰 |
| `@sehee-design/docs` | 컴포넌트를 눈으로 확인하는 문서 사이트 |

`@sehee-design/react`는 `@sehee-design/tokens`를 의존해요.

## 개발

Node 24 이상과 pnpm이 필요해요.

```bash
pnpm install
```

```bash
pnpm dev
```

| 명령어           | 설명                               |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | 패키지를 빌드하고 문서 사이트 실행 |
| `pnpm build`     | 모든 패키지 빌드                   |
| `pnpm typecheck` | 타입 검사                          |
| `pnpm lint`      | ESLint                             |
| `pnpm test`      | 테스트                             |
| `pnpm format`    | Prettier로 포맷                    |

코드 스타일, 브랜치, 커밋 규칙은 [AGENTS.md](AGENTS.md)를 봐 주세요.

## 라이선스

[MIT](LICENSE)
