import { tv, type VariantProps } from 'tailwind-variants';

export const textareaStyles = tv({
  base: [
    'w-full rounded-sm border text-theme-primary transition-colors outline-none focus:ring-0',
    'placeholder:text-theme-muted placeholder:italic',
    'focus:border-theme-accent',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    variant: {
      default: 'border-theme-base bg-theme-base',
      dark: 'border-theme-base bg-theme-sunken',
    },
    size: {
      sm: 'px-1.5 py-1 text-xs',
      md: 'px-2 py-1.5 text-sm',
      lg: 'px-2.5 py-2 text-base',
    },
    validation: {
      valid: 'border-intent-success focus:border-intent-success',
      invalid: 'border-intent-danger focus:border-intent-danger',
      validation: 'border-intent-warning focus:border-intent-warning',
    },
    resize: {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    resize: 'vertical',
  },
});

export type TextareaVariants = VariantProps<typeof textareaStyles>;
