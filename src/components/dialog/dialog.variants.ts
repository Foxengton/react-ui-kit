import { tv, type VariantProps } from 'tailwind-variants';

export const dialogStyles = tv({
  slots: {
    backdrop: [
      'fixed inset-0 z-50 bg-black/45 backdrop-blur-xs',
      'transition-opacity duration-150 ease-out data-closed:opacity-0',
    ],
    wrapper: 'fixed inset-0 z-50 flex w-screen items-center justify-center overflow-y-auto p-4',
    panel: [
      'flex w-full flex-col rounded-sm border bg-theme-base text-sm text-theme-primary shadow-md focus:outline-none',
      'transition duration-150 ease-out data-closed:scale-95 data-closed:opacity-0',
    ],
    header: 'flex shrink-0 items-center justify-between gap-3 border-b px-3 py-2.5 select-none',
    title: 'text-base font-bold text-theme-primary',
    content: 'min-h-0 max-h-[80svh] flex-1 overflow-y-auto p-3 leading-relaxed text-theme-primary/90',
    actions: 'flex shrink-0 items-center justify-end gap-1.5 border-t bg-theme-raised/40 px-3 py-2',
  },
  variants: {
    size: {
      xs: { panel: 'max-w-sm' }, // 384px — подтверждения (удалить, выйти)
      sm: { panel: 'max-w-md' }, // 448px — компактные формы
      md: { panel: 'max-w-xl' }, // 576px — стандартные формы (по умолчанию)
      lg: { panel: 'max-w-3xl' }, // 768px — сложные формы и списки
      xl: { panel: 'max-w-5xl' }, // 1024px — таблицы и дашборды
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type DialogVariants = VariantProps<typeof dialogStyles>;
