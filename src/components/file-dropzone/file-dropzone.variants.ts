import { tv, type VariantProps } from 'tailwind-variants';

export const fileDropzoneStyles = tv({
  slots: {
    root: [
      'group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed p-6 text-center transition-colors',
      'border-theme-base hover:border-theme-accent',
      'focus-within:border-theme-accent',
      'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-theme-accent',
    ],
    icon: 'size-8 text-theme-accent transition-transform group-hover:scale-105',
    title: 'text-sm font-medium text-theme-primary',
    description: 'text-xs text-theme-muted',
    fileBadge:
      'mt-1 inline-flex items-center gap-1.5 rounded-sm border border-theme-base bg-theme-base px-2.5 py-1 text-xs text-theme-primary',
  },
  variants: {
    variant: {
      default: {
        root: 'bg-theme-base',
      },
      dark: {
        root: 'bg-theme-sunken',
      },
    },
    dragging: {
      true: {
        root: 'border-theme-accent bg-theme-accent/10',
      },
    },
    invalid: {
      true: {
        root: 'border-intent-danger hover:border-intent-danger',
      },
    },
    disabled: {
      true: {
        root: 'pointer-events-none opacity-50',
      },
    },
  },
  defaultVariants: {
    variant: 'dark',
    dragging: false,
    invalid: false,
    disabled: false,
  },
});

export type FileDropzoneVariants = VariantProps<typeof fileDropzoneStyles>;
