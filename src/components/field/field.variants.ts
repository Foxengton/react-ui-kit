import { tv, VariantProps } from 'tailwind-variants';

export const fieldsetStyles = tv({
  slots: {
    base: 'text-theme-primary transition flex',
    label: 'flex items-center select-none cursor-pointer',
    description: '',
    error: 'mt-0.5',
    requiredStar: 'ml-0.5 select-none font-bold text-intent-danger text-xs',
  },
  variants: {
    layout: {
      default: {
        base: 'flex-col gap-1',
      },
      inline: {
        base: 'flex-row items-center gap-1 cursor-pointer select-none',
      },
      checkbox: {
        base: 'flex-row-reverse flex-wrap items-center justify-end gap-x-2 gap-y-1 cursor-pointer select-none',
        error: 'w-full text-start',
        description: 'w-full text-start',
      },
    },
    disabled: {
      true: {
        base: 'pointer-events-none opacity-60',
      },
    },
    full: {
      true: {
        base: 'w-full',
      },
    },
  },
  defaultVariants: {
    layout: 'default',
  },
});

export type FieldsetVariants = VariantProps<typeof fieldsetStyles>;
