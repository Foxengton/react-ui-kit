import { tv, type VariantProps } from 'tailwind-variants';

import { controlHeightMap } from '../../lib/control-size.variants';

export const comboboxStyles = tv({
  slots: {
    wrapper: [
      'relative w-full',
      'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-theme-accent',
    ],
    input: [
      'w-full truncate border text-theme-primary outline-none transition-colors focus:ring-0',
      'placeholder:text-theme-muted placeholder:italic',
      'not-data-open:rounded-sm data-open:rounded-t-sm data-open:border-theme-accent',
      'focus:border-theme-accent',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    iconButton: [
      'group absolute inset-y-0 right-0 flex cursor-pointer items-center justify-center px-2 text-theme-muted transition-colors',
      'hover:text-theme-primary',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    icon: 'size-4 shrink-0 transition-transform duration-150 group-data-open:rotate-180',
    options: [
      'z-50 flex max-h-60 w-(--input-width) flex-col gap-0.5 overflow-y-auto rounded-b-sm border border-t-0 p-1 text-theme-primary shadow-md outline-none',
      'transition duration-150 ease-out [--anchor-gap:0px] data-leave:data-closed:opacity-0',
    ],
    option: [
      'group flex cursor-pointer items-center justify-between gap-2 rounded-sm px-2 py-1 text-sm transition-colors',
      'data-focus:interactive-shade data-selected:bg-theme-accent/15 data-selected:font-medium data-selected:text-theme-primary',
      'data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-theme-accent',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    optionCheck: 'size-4 shrink-0 text-theme-accent opacity-0 transition-opacity group-data-selected:opacity-100',
    empty: 'px-2 py-2 text-center text-xs italic text-theme-muted',
    limitHint: 'border-t border-theme-base/50 px-2 py-1 text-center text-xs text-theme-muted',
  },
  variants: {
    variant: {
      default: {
        input: 'border-theme-base bg-theme-base',
        options: 'border-theme-base bg-theme-base',
      },
      dark: {
        input: 'border-theme-base bg-theme-sunken',
        options: 'border-theme-base bg-theme-sunken',
      },
    },
    size: {
      sm: { input: `${controlHeightMap.sm} pl-1.5 pr-6 text-xs` },
      md: { input: `${controlHeightMap.md} pl-2 pr-7 text-sm` },
      lg: { input: `${controlHeightMap.lg} pl-2.5 pr-8 text-base` },
    },
    invalid: {
      true: {
        input: 'border-intent-danger data-open:border-intent-danger focus:border-intent-danger',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    invalid: false,
  },
});

export type ComboboxVariants = VariantProps<typeof comboboxStyles>;
