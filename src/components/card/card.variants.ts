import { tv, VariantProps } from 'tailwind-variants';

export const cardStyles = tv({
  slots: {
    base: 'group flex flex-col gap-2 rounded-sm p-2 transition-all overflow-hidden text-theme-primary border',
    imageWrapper:
      'relative aspect-video overflow-hidden -mx-2 -mt-2 border-b border-theme-base last:mb-0 last:border-b-0',
    image: 'object-cover w-full h-full transition-all group-hover:scale-105',
    body: 'flex flex-col gap-1 flex-1 min-w-0',
    paragraph: 'leading-relaxed',
    paragraphLabel: 'font-semibold text-theme-primary',
    footer: 'mt-auto pt-2 border-t flex items-center justify-end gap-2',
  },
  variants: {
    variant: {
      default: {
        base: 'bg-theme-base',
      },
      dark: {
        base: 'bg-theme-sunken',
      },
    },
    intent: {
      info: {
        base: 'border-intent-info',
      },
      success: {
        base: 'border-intent-success',
      },
      warning: {
        base: 'border-intent-warning',
      },
      danger: {
        base: 'border-intent-danger',
      },
    },
    interactive: {
      true: {
        base: 'cursor-pointer interactive-shade hover:border-theme-accent',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    interactive: false,
  },
});

export type CardVariants = VariantProps<typeof cardStyles>;
