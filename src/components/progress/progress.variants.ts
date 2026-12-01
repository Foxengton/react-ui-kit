import { tv, type VariantProps } from 'tailwind-variants';

export const progressStyles = tv({
  slots: {
    root: 'flex w-full flex-col gap-1',
    header: 'flex items-center justify-between gap-2 text-xs',
    label: 'truncate font-medium text-theme-primary',
    value: 'shrink-0 font-mono text-theme-muted tabular-nums',
    track: 'w-full overflow-hidden rounded-full border border-theme-base/50',
    indicator: 'h-full rounded-full transition-all duration-300 ease-out',
  },
  variants: {
    variant: {
      default: {
        track: 'bg-theme-base',
      },
      dark: {
        track: 'bg-theme-sunken',
      },
    },
    size: {
      sm: { track: 'h-1.5' }, // 6px — компактный (внутри таблиц и карточек)
      md: { track: 'h-2' }, // 8px — базовый размер по умолчанию
      lg: { track: 'h-3' }, // 12px — крупные виджеты
    },
    intent: {
      accent: { indicator: 'bg-theme-accent' },
      success: { indicator: 'bg-lime-500' },
      warning: { indicator: 'bg-orange-500' },
      danger: { indicator: 'bg-rose-500' },
      info: { indicator: 'bg-sky-500' },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    intent: 'accent',
  },
});

export type ProgressVariants = VariantProps<typeof progressStyles>;
