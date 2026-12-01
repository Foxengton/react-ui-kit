import { tv, type VariantProps } from 'tailwind-variants';

export const accordionStyles = tv({
  slots: {
    base: 'w-full overflow-hidden rounded-sm border transition-colors',
    header: [
      'group flex w-full cursor-pointer items-center justify-between gap-2 p-2 text-left select-none transition-colors',
      'interactive-shade focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-theme-accent',
    ],
    title: 'min-w-0 flex-1 font-medium text-theme-primary',
    icon: 'shrink-0 text-theme-muted transition-transform duration-200 group-hover:text-theme-primary',
    contentWrapper: 'grid w-full transition-[grid-template-rows] duration-200 ease-out',
    contentInner: 'overflow-hidden',
    content: 'border-t border-theme-base/60 px-2 pb-2.5 pt-2 text-sm leading-relaxed text-theme-primary/90',
  },
  variants: {
    variant: {
      default: {
        base: 'border-theme-base bg-theme-base',
      },
      dark: {
        base: 'border-theme-base bg-theme-sunken',
      },
    },
    isOpen: {
      true: {
        icon: 'rotate-180',
        contentWrapper: 'grid-rows-[1fr]',
      },
      false: {
        icon: 'rotate-0',
        contentWrapper: 'grid-rows-[0fr]',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    isOpen: false,
  },
});

export type AccordionVariants = VariantProps<typeof accordionStyles>;
