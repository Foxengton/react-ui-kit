import { tv, type VariantProps } from 'tailwind-variants';

export const tableStyles = tv({
  slots: {
    wrapper: 'w-full overflow-x-auto',
    base: 'w-full border-separate border-spacing-0.5 text-sm text-theme-primary',
    thead: 'text-xs font-semibold tracking-wider text-theme-muted uppercase',
    tbody: '',
    tr: 'group transition-colors',
    th: 'rounded-sm px-2 py-1.5 font-semibold',
    td: 'rounded-sm px-2 py-1',
  },
  variants: {
    variant: {
      default: { th: 'bg-theme-base', td: 'bg-theme-base' },
      light: { th: 'bg-theme-raised', td: 'bg-theme-raised' },
      dark: { th: 'bg-theme-sunken', td: 'bg-theme-sunken' },
    },
    // Уровни вложенности (глубины) строк таблицы
    depth: {
      100: { td: 'bg-theme-raised' },
      80: { td: 'bg-theme-raised/80' },
      60: { td: 'bg-theme-raised/60' },
      40: { td: 'bg-theme-raised/40' },
      20: { td: 'bg-theme-raised/20' },
    },
    align: {
      start: { th: 'text-start', td: 'text-start' },
      center: { th: 'text-center', td: 'text-center' },
      end: { th: 'text-end', td: 'text-end' },
    },
    valign: {
      top: { td: 'align-top' },
      middle: { td: 'align-middle' },
      bottom: { td: 'align-bottom' },
    },
    intent: {
      none: {},
      danger: { td: 'font-medium text-intent-danger' },
      success: { td: 'font-medium text-intent-success' },
      warning: { td: 'font-medium text-intent-warning' },
    },
    mono: {
      true: { td: 'font-mono tabular-nums' },
    },
    stickyHeader: {
      true: {
        th: 'sticky top-0 z-10 shadow-xs',
      },
    },
  },
  defaultVariants: {
    variant: 'light',
    align: 'start',
    valign: 'middle',
    intent: 'none',
    mono: false,
    stickyHeader: false,
  },
});

export type TableVariants = VariantProps<typeof tableStyles>;
