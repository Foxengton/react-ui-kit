import { tv, type VariantProps } from 'tailwind-variants';

export const tooltipStyles = tv({
  base: [
    'pointer-events-none fixed z-100 max-w-xs rounded-sm border border-theme-base bg-theme-raised px-2 py-1 text-xs font-medium text-theme-primary shadow-md',
    'transition-opacity duration-150 ease-out',
  ],
  variants: {
    side: {
      top: '-translate-x-1/2 -translate-y-full',
      bottom: '-translate-x-1/2',
      left: '-translate-x-full -translate-y-1/2',
      right: '-translate-y-1/2',
    },
    visible: {
      true: 'opacity-100',
      false: 'opacity-0',
    },
  },
  defaultVariants: {
    side: 'top',
    visible: false,
  },
});

export type TooltipVariants = VariantProps<typeof tooltipStyles>;
