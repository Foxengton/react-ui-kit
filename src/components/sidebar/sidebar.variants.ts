import { tv, type VariantProps } from 'tailwind-variants';

export const sidebarStyles = tv({
  slots: {
    base: 'flex h-full shrink-0 flex-col border-r bg-theme-base text-theme-primary transition-all select-none overflow-hidden',
    header: 'flex h-11 shrink-0 items-center justify-between gap-2 border-b px-2.5',
    body: 'min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-2 flex flex-col gap-2',
    footer: 'shrink-0 border-t p-2 flex flex-col gap-1',
    group: 'flex flex-col gap-1',
    groupLabel: 'px-2 py-1 text-xs font-semibold uppercase tracking-wider text-theme-muted truncate',
    item: [
      'group flex h-8 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-sm font-medium transition-colors',
      'text-theme-primary interactive-shade',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
    ],
    itemIcon: 'size-4 shrink-0 text-theme-muted transition-colors group-hover:text-theme-primary',
    itemLabel: 'min-w-0 flex-1 truncate whitespace-nowrap',
  },
  variants: {
    collapsed: {
      true: {
        base: 'w-11',
        header: 'justify-center px-0 gap-0',
        body: 'p-1.5 items-center',
        footer: 'p-1.5 items-center',
        group: 'w-full items-center',
        groupLabel: 'hidden',
        item: 'size-8 justify-center px-0 gap-0',
      },
      false: {
        base: 'w-56',
      },
    },
    active: {
      true: {
        item: 'bg-theme-accent text-theme-on-accent shadow-button hover:bg-theme-accent-hover',
        itemIcon: 'text-theme-on-accent group-hover:text-theme-on-accent',
      },
    },
  },
  defaultVariants: {
    collapsed: false,
    active: false,
  },
});

export type SidebarVariants = VariantProps<typeof sidebarStyles>;
