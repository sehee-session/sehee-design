import {
  createVar,
  fallbackVar,
  style,
  styleVariants,
} from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const slotSize = createVar();

const base = style({
  flexShrink: 0,
  verticalAlign: 'middle',
});

export const defaultIconSize = style([
  base,
  {
    width: fallbackVar(slotSize, vars.size.md),
    height: fallbackVar(slotSize, vars.size.md),
  },
]);

export const iconSizes = styleVariants({
  sm: [base, { width: vars.size.sm, height: vars.size.sm }],
  md: [base, { width: vars.size.md, height: vars.size.md }],
  lg: [base, { width: vars.size.lg, height: vars.size.lg }],
});
