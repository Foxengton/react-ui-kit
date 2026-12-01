import { tv, type VariantProps } from 'tailwind-variants';

import { surfaceIntentVariants } from '../../lib/intent.variants';
import type { TailwindColorVariant } from '../../utils';

const paletteColorMap: Record<TailwindColorVariant, string> = {
  red: 'bg-red-500/20 text-red-800 border-red-600/45 dark:text-red-200 dark:border-red-400/45',
  orange: 'bg-orange-500/20 text-orange-800 border-orange-600/45 dark:text-orange-200 dark:border-orange-400/45',
  amber: 'bg-amber-500/20 text-amber-800 border-amber-600/45 dark:text-amber-200 dark:border-amber-400/45',
  yellow: 'bg-yellow-500/20 text-yellow-800 border-yellow-600/45 dark:text-yellow-200 dark:border-yellow-400/45',
  lime: 'bg-lime-500/20 text-lime-800 border-lime-600/45 dark:text-lime-200 dark:border-lime-400/45',
  green: 'bg-green-500/20 text-green-800 border-green-600/45 dark:text-green-200 dark:border-green-400/45',
  emerald: 'bg-emerald-500/20 text-emerald-800 border-emerald-600/45 dark:text-emerald-200 dark:border-emerald-400/45',
  teal: 'bg-teal-500/20 text-teal-800 border-teal-600/45 dark:text-teal-200 dark:border-teal-400/45',
  cyan: 'bg-cyan-500/20 text-cyan-800 border-cyan-600/45 dark:text-cyan-200 dark:border-cyan-400/45',
  sky: 'bg-sky-500/20 text-sky-800 border-sky-600/45 dark:text-sky-200 dark:border-sky-400/45',
  blue: 'bg-blue-500/20 text-blue-800 border-blue-600/45 dark:text-blue-200 dark:border-blue-400/45',
  indigo: 'bg-indigo-500/20 text-indigo-800 border-indigo-600/45 dark:text-indigo-200 dark:border-indigo-400/45',
  violet: 'bg-violet-500/20 text-violet-800 border-violet-600/45 dark:text-violet-200 dark:border-violet-400/45',
  purple: 'bg-purple-500/20 text-purple-800 border-purple-600/45 dark:text-purple-200 dark:border-purple-400/45',
  fuchsia: 'bg-fuchsia-500/20 text-fuchsia-800 border-fuchsia-600/45 dark:text-fuchsia-200 dark:border-fuchsia-400/45',
  pink: 'bg-pink-500/20 text-pink-800 border-pink-600/45 dark:text-pink-200 dark:border-pink-400/45',
  rose: 'bg-rose-500/20 text-rose-800 border-rose-600/45 dark:text-rose-200 dark:border-rose-400/45',
  slate: 'bg-slate-500/20 text-slate-800 border-slate-600/45 dark:text-slate-200 dark:border-slate-400/45',
  gray: 'bg-gray-500/20 text-gray-800 border-gray-600/45 dark:text-gray-200 dark:border-gray-400/45',
  zinc: 'bg-zinc-500/20 text-zinc-800 border-zinc-600/45 dark:text-zinc-200 dark:border-zinc-400/45',
  neutral: 'bg-neutral-500/20 text-neutral-800 border-neutral-600/45 dark:text-neutral-200 dark:border-neutral-400/45',
  stone: 'bg-stone-500/20 text-stone-800 border-stone-600/45 dark:text-stone-200 dark:border-stone-400/45',
};

export const badgeStyles = tv({
  extend: surfaceIntentVariants,
  base: 'inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full border font-medium transition-all',
  variants: {
    color: paletteColorMap,
    size: {
      sm: 'px-1.5 py-0.5 text-xs leading-none',
      md: 'px-3 py-0.5 text-sm leading-tight',
    },
    isClickable: {
      true: 'cursor-pointer interactive-shade',
    },
  },
  defaultVariants: {
    intent: undefined,
    size: 'md',
    outline: false,
  },
});

export type BadgeVariants = VariantProps<typeof badgeStyles>;
