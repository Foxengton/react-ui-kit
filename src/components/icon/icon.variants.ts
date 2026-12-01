import { tv, type VariantProps } from 'tailwind-variants';

export const iconStyles = tv({
  base: 'shrink-0',
  variants: {
    size: {
      sm: 'size-4', // 16px
      md: 'size-5', // 20px
      lg: 'size-6', // 24px
    },
    disabled: {
      true: 'pointer-events-none opacity-50',
    },
    isClickable: {
      true: 'cursor-pointer',
    },
    intent: {
      none: '',
      muted: 'text-theme-muted',
      accent: 'text-theme-accent',
      success: 'text-intent-success',
      danger: 'text-intent-danger',
      warning: 'text-intent-warning',
      info: 'text-intent-info',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});

export type IconVariants = VariantProps<typeof iconStyles>;
