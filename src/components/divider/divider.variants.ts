import { tv, type VariantProps } from 'tailwind-variants';

export const dividerStyles = tv({
  slots: {
    base: 'shrink-0 flex items-center text-theme-muted select-none',
    line: 'bg-theme-base shrink-0',
    label: 'px-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap',
  },
  variants: {
    orientation: {
      horizontal: {
        base: 'w-full flex-row',
        line: 'h-px flex-1',
      },
      vertical: {
        base: 'min-h-4 self-stretch flex-col',
        line: 'w-px flex-1',
      },
    },
    /** Внешние отступы вокруг разделителя для быстрого ритма */
    spacing: {
      none: '',
      sm: '',
      md: '',
      lg: '',
    },
    /** Тон или яркость линии */
    tone: {
      default: {
        line: 'bg-(--line-base)',
      },
      subtle: {
        line: 'bg-(--line-base)/50',
      },
      accent: {
        line: 'bg-theme-accent',
      },
    },
  },
  compoundVariants: [
    // Горизонтальные отступы (my-*)
    { orientation: 'horizontal', spacing: 'sm', class: { base: 'my-1' } },
    { orientation: 'horizontal', spacing: 'md', class: { base: 'my-2' } },
    { orientation: 'horizontal', spacing: 'lg', class: { base: 'my-4' } },
    // Вертикальные отступы (mx-*)
    { orientation: 'vertical', spacing: 'sm', class: { base: 'mx-1' } },
    { orientation: 'vertical', spacing: 'md', class: { base: 'mx-2' } },
    { orientation: 'vertical', spacing: 'lg', class: { base: 'mx-4' } },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    spacing: 'none',
    tone: 'default',
  },
});

export type DividerVariants = VariantProps<typeof dividerStyles>;
