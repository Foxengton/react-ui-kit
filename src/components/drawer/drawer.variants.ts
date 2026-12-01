import { tv, type VariantProps } from 'tailwind-variants';

export const drawerStyles = tv({
  slots: {
    backdrop: [
      'fixed inset-0 z-40 bg-black/50 backdrop-blur-[1px]',
      'transition-opacity duration-250 ease-out data-closed:opacity-0',
    ],
    panel: [
      'fixed z-50 flex flex-col bg-theme-raised text-theme-primary shadow-xl border-theme-base',
      'transition-transform duration-250 ease-out',
      'translate-x-0 translate-y-0',
    ],
    header: 'flex shrink-0 items-center justify-between gap-2 border-b border-theme-base px-3 py-2',
    body: 'min-h-0 flex-1 overflow-y-auto p-3',
    footer: 'flex shrink-0 items-center justify-end gap-1.5 border-t border-theme-base bg-theme-base/60 px-3 py-2',
  },
  variants: {
    anchor: {
      right: {
        panel: 'inset-y-0 right-0 left-auto border-l data-closed:translate-x-full',
      },
      left: {
        panel: 'inset-y-0 left-0 right-auto border-r data-closed:-translate-x-full',
      },
      top: {
        panel: 'inset-x-0 top-0 bottom-auto border-b data-closed:-translate-y-full',
      },
      bottom: {
        panel: 'inset-x-0 bottom-0 top-auto border-t data-closed:translate-y-full',
      },
    },
    size: {
      sm: {},
      md: {},
      lg: {},
      xl: {},
      full: {},
    },
  },
  compoundVariants: [
    // Ширина для боковых панелей (left / right)
    { anchor: ['left', 'right'], size: 'sm', class: { panel: 'w-full max-w-xs' } },
    { anchor: ['left', 'right'], size: 'md', class: { panel: 'w-full max-w-md' } },
    { anchor: ['left', 'right'], size: 'lg', class: { panel: 'w-full max-w-xl' } },
    { anchor: ['left', 'right'], size: 'xl', class: { panel: 'w-full max-w-3xl' } },
    { anchor: ['left', 'right'], size: 'full', class: { panel: 'w-screen' } },
    // Высота для верхних и нижних панелей (top / bottom)
    { anchor: ['top', 'bottom'], size: 'sm', class: { panel: 'max-h-[30vh]' } },
    { anchor: ['top', 'bottom'], size: 'md', class: { panel: 'max-h-[50vh]' } },
    { anchor: ['top', 'bottom'], size: 'lg', class: { panel: 'max-h-[75vh]' } },
    { anchor: ['top', 'bottom'], size: 'xl', class: { panel: 'max-h-[90vh]' } },
    { anchor: ['top', 'bottom'], size: 'full', class: { panel: 'h-screen' } },
  ],
  defaultVariants: {
    anchor: 'right',
    size: 'md',
  },
});

export type DrawerVariants = VariantProps<typeof drawerStyles>;
