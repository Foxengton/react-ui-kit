import { tv, type VariantProps } from 'tailwind-variants';

export const tabsStyles = tv({
  slots: {
    root: '',
    list: 'shrink-0',
    trigger: 'whitespace-nowrap',
    content: 'min-w-0 flex-1',
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: {
        root: 'items-start',
        trigger: 'w-full justify-start',
        content: 'pl-2',
      },
    },
    fullWidth: {
      true: {
        list: 'w-full',
        trigger: 'flex-1',
      },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    fullWidth: false,
  },
});

export type TabsVariants = VariantProps<typeof tabsStyles>;
