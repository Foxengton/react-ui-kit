import { tv, type VariantProps } from 'tailwind-variants';

export const spinnerStyles = tv({
  slots: {
    base: 'inline-flex shrink-0 items-center justify-center',
    ring: 'animate-spin rounded-full border-2 border-theme-base border-t-theme-accent',
    cat: 'cat-spinner w-full h-full',
  },
  variants: {
    size: {
      xs: { base: 'size-4', ring: 'size-4 border-2' }, // 16px (внутрь Button / Input)
      sm: { base: 'size-6', ring: 'size-6 border-2' }, // 24px
      md: { base: 'size-12', ring: 'size-10 border-3' }, // 48px (для карточек и таблиц)
      lg: { base: 'size-28', ring: 'size-14 border-4' }, // 112px (для модалок)
      xl: { base: 'size-64', ring: 'size-16 border-4' }, // 256px (для полноэкранной загрузки)
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type SpinnerVariants = VariantProps<typeof spinnerStyles>;

export const loadingOverlayStyles = tv({
  base: 'flex flex-col items-center justify-center gap-3 text-theme-primary select-none',
  variants: {
    mode: {
      fullscreen: 'fixed inset-0 z-50 h-dvh w-dvw bg-theme-sunken',
      contained: 'w-full min-h-48 rounded-sm bg-theme-base/80 backdrop-blur-xs p-6',
    },
  },
  defaultVariants: {
    mode: 'fullscreen',
  },
});

export type LoadingOverlayVariants = VariantProps<typeof loadingOverlayStyles>;
