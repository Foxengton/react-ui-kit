import { tv, type VariantProps } from 'tailwind-variants';

import { controlHeightMap } from '../../lib/control-size.variants';

export const inputStyles = tv({
  slots: {
    wrapper: [
      'flex w-full items-center gap-1.5 rounded-sm border transition-colors',
      'focus-within:border-theme-accent',
      'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-theme-accent',
      'has-disabled:pointer-events-none has-disabled:opacity-50',
    ],
    input: [
      'min-w-0 flex-1 bg-transparent text-theme-primary outline-none focus:ring-0',
      'placeholder:text-theme-muted placeholder:italic',
    ],
    iconLeft: 'flex shrink-0 items-center justify-center text-theme-muted [&>button]:-my-1 [&>button]:-ml-1',
    iconRight: 'flex shrink-0 items-center justify-center text-theme-muted [&>button]:-my-1 [&>button]:-mr-1',
  },
  variants: {
    variant: {
      default: {
        wrapper: 'border-theme-base bg-theme-base',
      },
      dark: {
        wrapper: 'border-theme-base bg-theme-sunken',
      },
    },
    size: {
      sm: { wrapper: `${controlHeightMap.sm} px-1.5 text-xs`, iconLeft: '[&_svg]:size-4', iconRight: '[&_svg]:size-4' },
      md: { wrapper: `${controlHeightMap.md} px-2 text-sm`, iconLeft: '[&_svg]:size-4', iconRight: '[&_svg]:size-4' },
      lg: {
        wrapper: `${controlHeightMap.lg} px-2.5 text-base`,
        iconLeft: '[&_svg]:size-5',
        iconRight: '[&_svg]:size-5',
      },
    },
    validation: {
      valid: {
        wrapper: 'border-intent-success focus-within:border-intent-success',
      },
      invalid: {
        wrapper: 'border-intent-danger focus-within:border-intent-danger',
      },
      validation: {
        wrapper: 'border-intent-warning focus-within:border-intent-warning',
      },
    },
    textAlign: {
      start: { input: 'text-start' },
      center: { input: 'text-center' },
      end: { input: 'text-end' },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    textAlign: 'start',
  },
});

export type InputVariants = VariantProps<typeof inputStyles>;
