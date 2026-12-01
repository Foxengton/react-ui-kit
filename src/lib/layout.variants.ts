import { tv, type VariantProps } from 'tailwind-variants';

export const layoutGapMap = {
  0: 'gap-0',
  1: 'gap-1', // 4px
  1.5: 'gap-1.5', // 6px
  2: 'gap-2', // 8px
  3: 'gap-3', // 12px
  4: 'gap-4', // 16px
  5: 'gap-5', // 20px
  6: 'gap-6', // 24px
} as const;

export const layoutAlignMap = {
  start: 'items-start justify-start',
  center: 'items-center justify-center',
  end: 'items-end justify-end',
  stretch: 'items-stretch justify-stretch',
  'center-start': 'items-center justify-start',
  'center-between': 'items-center justify-between',
  'center-end': 'items-center justify-end',
  'start-stretch': 'items-start justify-stretch',
  'start-between': 'items-start justify-between',
  'start-start': 'items-start justify-start',
  'baseline-between': 'items-baseline justify-between',
  'baseline-center': 'items-baseline justify-center',
  'baseline-start': 'items-baseline justify-start',
  'end-start': 'items-end justify-start',
  'start-center': 'items-start justify-center',
} as const;

export const layoutVariants = tv({
  variants: {
    align: layoutAlignMap,
    gap: layoutGapMap,
  },
});

export type LayoutVariantProps = VariantProps<typeof layoutVariants>;
