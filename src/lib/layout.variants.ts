import { tv, type VariantProps } from 'tailwind-variants';

export const layoutGapMap = {
  0: 'gap-0', // 0px  — вплотную (приклеенные элементы, сплит-блоки)
  1: 'gap-1', // 4px  — тесная группа (иконка + текст, бейджи, теги)
  2: 'gap-2', // 8px  — базовый дефолт (элементы в строке, поля формы)
  4: 'gap-4', // 16px — разделение логических блоков внутри карточки/секции
  6: 'gap-6', // 24px — крупные секции страницы
} as const;

export const layoutAlignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
} as const;

export const layoutJustifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
} as const;

export const layoutVariants = tv({
  variants: {
    align: layoutAlignMap,
    justify: layoutJustifyMap,
    gap: layoutGapMap,
  },
});

export type LayoutVariantProps = VariantProps<typeof layoutVariants>;
