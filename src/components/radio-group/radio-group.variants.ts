import { tv, type VariantProps } from 'tailwind-variants';

export const radioStyles = tv({
  slots: {
    group: 'flex',
    radio: [
      'group relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150',
      'interactive-shade',
      'data-checked:border-theme-accent',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    dot: 'pointer-events-none rounded-full bg-theme-accent opacity-0 scale-50 transition-all duration-150 group-data-checked:opacity-100 group-data-checked:scale-100',
    optionLabel: 'cursor-pointer font-normal text-theme-primary',
  },
  variants: {
    variant: {
      default: {
        radio: 'border-theme-base bg-theme-base hover:border-theme-accent',
      },
      dark: {
        radio: 'border-theme-base bg-theme-sunken hover:border-theme-accent',
      },
    },
    size: {
      sm: {
        radio: 'size-3.5',
        dot: 'size-1.5',
      },
      md: {
        radio: 'size-4',
        dot: 'size-2',
      },
      lg: {
        radio: 'size-5',
        dot: 'size-2.5',
      },
    },
    orientation: {
      vertical: {
        group: 'flex-col gap-2',
      },
      horizontal: {
        group: 'flex-row flex-wrap items-center gap-4',
      },
    },
    invalid: {
      true: {
        radio: 'border-intent-danger hover:border-intent-danger data-checked:border-intent-danger',
        dot: 'bg-intent-danger',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    orientation: 'vertical',
    invalid: false,
  },
});

export type RadioVariants = VariantProps<typeof radioStyles>;
