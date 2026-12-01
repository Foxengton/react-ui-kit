import { tv, type VariantProps } from 'tailwind-variants';

export const checkboxStyles = tv({
  slots: {
    base: [
      'group relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm border transition-colors ',
      'interactive-shade',
      'data-checked:border-theme-accent data-checked:bg-theme-accent',
      'data-indeterminate:border-theme-accent data-indeterminate:bg-theme-accent',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    icon: 'pointer-events-none text-theme-on-accent opacity-0 transition-opacity ',
  },
  variants: {
    variant: {
      default: {
        base: 'bg-theme-base hover:border-theme-accent',
      },
      dark: {
        base: 'bg-theme-sunken hover:border-theme-accent',
      },
    },
    size: {
      sm: {
        base: 'size-3.5',
        icon: 'size-2.5',
      },
      md: {
        base: 'size-4',
        icon: 'size-3',
      },
      lg: {
        base: 'size-5',
        icon: 'size-3.5',
      },
    },
    invalid: {
      true: {
        base: 'border-intent-danger hover:border-intent-danger data-checked:border-intent-danger data-checked:bg-intent-danger',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    invalid: false,
  },
});

export type CheckboxVariants = VariantProps<typeof checkboxStyles>;
