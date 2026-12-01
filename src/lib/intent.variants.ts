import { tv, type VariantProps } from 'tailwind-variants';

export const textIntentMap = {
  none: '',
  muted: 'text-theme-muted',
  accent: 'text-theme-accent',
  success: 'text-intent-success',
  danger: 'text-intent-danger',
  warning: 'text-intent-warning',
  info: 'text-intent-info',
} as const;

// 1. Для текстовых элементов и иконок (Text, Icon, MenuItem)
export const textIntentVariants = tv({
  variants: {
    intent: textIntentMap,
  },
  defaultVariants: {
    intent: 'none',
  },
});

export type TextIntent = NonNullable<VariantProps<typeof textIntentVariants>['intent']>;

// Чистый словарь классов для поверхностей (фон + текст + граница)
export const surfaceIntentMap = {
  none: '',
  muted: 'bg-theme-sunken text-theme-muted border-theme-base',
  accent: 'bg-theme-accent text-theme-on-accent border-theme-accent',
  success: 'bg-intent-success text-intent-success border-intent-success',
  danger: 'bg-intent-danger text-intent-danger border-intent-danger',
  warning: 'bg-intent-warning text-intent-warning border-intent-warning',
  info: 'bg-intent-info text-intent-info border-intent-info',
} as const;

export type SurfaceIntent = keyof typeof surfaceIntentMap;

// Плоский tv-пресет для однослотовых компонентов (например, Badge)
export const surfaceIntentVariants = tv({
  variants: {
    intent: surfaceIntentMap,
  },
  defaultVariants: {
    intent: 'none',
  },
});
