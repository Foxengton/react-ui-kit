import { tv, type VariantProps } from 'tailwind-variants';

export const switchStyles = tv({
  slots: {
    track: [
      'group relative inline-flex shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors',
      'bg-theme-sunken border-theme-base interactive-shade',
      'data-checked:bg-theme-accent data-checked:border-theme-accent',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    thumb: [
      'pointer-events-none inline-block rounded-full bg-theme-raised shadow-button transition-transform',
      'group-data-checked:bg-theme-on-accent',
    ],
  },
  variants: {
    size: {
      sm: {
        track: 'h-4 w-7',
        thumb: 'size-2.5 translate-x-0 group-data-checked:translate-x-3',
      },
      md: {
        track: 'h-5 w-9',
        thumb: 'size-3.5 translate-x-0 group-data-checked:translate-x-4',
      },
      lg: {
        track: 'h-6 w-11',
        thumb: 'size-4.5 translate-x-0 group-data-checked:translate-x-5',
      },
    },
    invalid: {
      true: {
        track: 'border-intent-danger data-checked:border-intent-danger',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    invalid: false,
  },
});

export type SwitchVariants = VariantProps<typeof switchStyles>;
