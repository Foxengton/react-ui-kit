import { tv, type VariantProps } from 'tailwind-variants';

import { surfaceIntentMap } from '../../lib/intent.variants';

export const alertStyles = tv({
  slots: {
    base: 'flex w-full items-start gap-2.5 rounded-sm border px-3 py-2 text-sm transition-colors',
    icon: 'mt-0.5 shrink-0',
    body: 'flex min-w-0 flex-1 flex-col gap-0.5',
    title: 'font-semibold leading-snug',
    content: 'leading-relaxed',
    closeButton: '-mr-1 -mt-0.5 shrink-0 text-current opacity-70 hover:opacity-100',
  },
  variants: {
    intent: {
      info: { base: surfaceIntentMap.info },
      success: { base: surfaceIntentMap.success },
      warning: { base: surfaceIntentMap.warning },
      danger: { base: surfaceIntentMap.danger },
    },
    variant: {
      solid: {},
      outline: {
        base: 'bg-transparent',
      },
    },
  },
  defaultVariants: {
    intent: 'info',
    variant: 'solid',
  },
});

export type AlertVariants = VariantProps<typeof alertStyles>;
