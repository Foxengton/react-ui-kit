import { tv, type VariantProps } from 'tailwind-variants';

import { controlMinHeightMap } from '../../lib/control-size.variants';

export const listboxStyles = tv({
  slots: {
    button: [
      'group relative flex w-full cursor-pointer items-center justify-between gap-2 border text-left text-theme-primary outline-none transition-colors',
      'not-data-open:rounded-sm data-open:rounded-t-sm data-open:border-theme-accent',
      'focus-visible:border-theme-accent',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
      'interactive-shade',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    buttonContainer: 'flex min-w-0 flex-1 flex-wrap items-center gap-1',
    valueText: 'min-w-0',
    placeholder: 'italic text-theme-muted',
    icon: 'size-4 shrink-0 text-theme-muted transition-transform group-data-hover:text-theme-primary group-data-open:rotate-180',
    options: [
      'z-50 flex w-(--button-width) flex-col gap-0.5 rounded-b-sm border border-t-0 p-1 text-theme-primary shadow-md outline-none',
      'transition ease-out [--anchor-gap:0px] empty:invisible data-leave:data-closed:opacity-0',
    ],
    option: [
      'group flex cursor-pointer items-center justify-between gap-2 rounded-sm px-2 py-1 text-sm transition-colors',
      'data-focus:interactive-shade data-selected:bg-theme-accent/15 data-selected:font-medium data-selected:text-theme-primary',
      'data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    optionText: 'min-w-0 flex-1',
    optionCheck: 'size-4 shrink-0 text-theme-accent opacity-0 transition-opacity group-data-selected:opacity-100',
  },
  variants: {
    variant: {
      default: {
        button: 'border-theme-base bg-theme-base',
        options: 'border-theme-base bg-theme-base',
      },
      dark: {
        button: 'border-theme-base bg-theme-sunken',
        options: 'border-theme-base bg-theme-sunken',
      },
    },
    size: {
      sm: { button: `${controlMinHeightMap.sm} px-1.5 py-0.5 text-xs` },
      md: { button: `${controlMinHeightMap.md} px-2 py-1 text-sm` },
      lg: { button: `${controlMinHeightMap.lg} px-2.5 py-1.5 text-base` },
    },
    multiline: {
      false: {
        buttonContainer: 'truncate',
        valueText: 'truncate',
        placeholder: 'truncate',
        optionText: 'truncate',
      },
      true: {
        valueText: 'whitespace-normal wrap-break-word leading-snug',
        placeholder: 'whitespace-normal wrap-break-word leading-snug',
        optionText: 'whitespace-normal wrap-break-word leading-snug',
      },
    },
    invalid: {
      true: {
        button: 'border-intent-danger data-open:border-intent-danger focus-visible:border-intent-danger',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    multiline: false,
    invalid: false,
  },
});

export type ListboxVariants = VariantProps<typeof listboxStyles>;
