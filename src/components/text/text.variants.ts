import { tv, VariantProps } from 'tailwind-variants';

import { textIntentVariants } from '../../lib/intent.variants';

export const textStyles = tv({
  extend: textIntentVariants,
  base: 'text-theme-primary',
  variants: {
    /** Семантический масштаб (размер и начертание) */
    variant: {
      h1: 'font-bold text-5xl',
      h2: 'font-bold text-3xl',
      h3: 'font-bold text-2xl',
      h4: 'font-bold text-lg',
      h5: 'font-bold text-base',
      body1: 'text-2xl',
      body2: 'text-lg',
      paragraph: 'text-base',
      caption: 'text-xs text-theme-muted',
      // FIELDS
      label: 'text-sm',
      description: 'text-xs',
    },
    /** Моноширинный шрифт для артикулов, цен, остатков и кодов любого размера */
    mono: {
      true: 'font-mono tracking-wide tabular-nums',
    },
    /** Утилита для длинного текста (срезание хвостов) */
    truncate: {
      true: 'block min-w-0 truncate',
    },
    nowrap: {
      true: 'whitespace-nowrap',
    },
    align: {
      start: 'text-start',
      center: 'text-center',
      end: 'text-end',
    },
  },
  defaultVariants: {
    variant: 'paragraph',
    intent: 'none',
  },
});

export type TextVariants = VariantProps<typeof textStyles>;
