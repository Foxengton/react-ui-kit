import { tv, type VariantProps } from 'tailwind-variants';

export const menuStyles = tv({
  slots: {
    items: [
      'z-50 min-w-44 rounded-sm border border-theme-base bg-theme-raised p-1 text-theme-primary shadow-lg outline-none',
      '[--anchor-gap:4px]',
      'origin-top transition duration-150 ease-out data-closed:scale-95 data-closed:opacity-0',
    ],
    item: [
      'group flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm transition-colors outline-none',
      'interactive-shade data-focus:bg-shade-hover',
      'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    itemIcon: 'flex size-4 shrink-0 items-center justify-center text-theme-muted group-data-focus:text-current',
    itemShortcut: 'ml-auto pl-3 font-mono text-xs text-theme-muted',
    label: 'px-2 py-1 text-xs font-semibold uppercase tracking-wider text-theme-muted',
  },
  variants: {
    intent: {
      default: {
        item: 'text-theme-primary',
      },
      danger: {
        item: 'text-intent-danger',
        itemIcon: 'text-intent-danger',
      },
      warning: {
        item: 'text-intent-warning',
        itemIcon: 'text-intent-warning',
      },
      success: {
        item: 'text-intent-success',
        itemIcon: 'text-intent-success',
      },
      info: {
        item: 'text-intent-info',
        itemIcon: 'text-intent-info',
      },
    },
    dense: {
      true: {
        items: 'min-w-36 p-0.5',
        item: 'gap-1.5 px-2 py-1 text-xs',
      },
    },
  },
  defaultVariants: {
    intent: 'default',
    dense: true,
  },
});

export type MenuVariants = VariantProps<typeof menuStyles>;
