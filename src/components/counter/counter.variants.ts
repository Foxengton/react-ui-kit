import { tv, type VariantProps } from 'tailwind-variants';

export const counterStyles = tv({
  slots: {
    base: 'inline-flex items-center gap-1 select-none',
    input: [
      'font-mono tabular-nums',
      '[&_input]:[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
    ],
  },
  variants: {
    size: {
      sm: { input: 'w-12' },
      md: { input: 'w-16' },
      lg: { input: 'w-20' },
    },
    fullWidth: {
      true: {
        base: 'w-full',
        input: 'w-auto flex-1',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    fullWidth: false,
  },
});

export type CounterVariants = VariantProps<typeof counterStyles>;
