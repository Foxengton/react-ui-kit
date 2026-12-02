import { tv, type VariantProps } from 'tailwind-variants';

import { surfaceIntentVariants } from '../../lib/intent.variants';

export const badgeStyles = tv({
  extend: surfaceIntentVariants,
  base: 'inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full border font-medium transition-all',
  variants: {
    size: {
      sm: 'px-1.5 py-0.5 text-xs leading-none',
      md: 'px-3 py-0.5 text-sm leading-tight',
    },
    isClickable: {
      true: 'cursor-pointer interactive-shade',
    },
  },
  defaultVariants: {
    intent: undefined,
    size: 'md',
    outline: false,
  },
});

export type BadgeVariants = VariantProps<typeof badgeStyles>;
