import { tv, type VariantProps } from 'tailwind-variants';

export const skeletonStyles = tv({
  base: 'animate-pulse select-none',
  variants: {
    variant: {
      default: 'bg-theme-raised',
      dark: 'bg-theme-sunken',
    },
    shape: {
      rect: 'rounded-sm',
      text: 'h-3.5 w-full rounded-xs',
      circle: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'default',
    shape: 'rect',
  },
});

export type SkeletonVariants = VariantProps<typeof skeletonStyles>;
