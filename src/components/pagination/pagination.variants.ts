import { tv, type VariantProps } from 'tailwind-variants';

export const paginationStyles = tv({
  slots: {
    base: 'select-none',
    button: 'justify-center px-1.5 font-mono tabular-nums',
    ellipsis: 'inline-flex items-center justify-center',
  },
  variants: {
    size: {
      sm: {
        button: 'min-w-7',
        ellipsis: 'size-7',
      },
      md: {
        button: 'min-w-8',
        ellipsis: 'size-8',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type PaginationVariants = VariantProps<typeof paginationStyles>;
