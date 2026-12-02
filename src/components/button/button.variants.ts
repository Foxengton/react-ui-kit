import { tv, type VariantProps } from 'tailwind-variants';

import { controlHeightMap, controlSquareMap } from '../../lib/control-size.variants';

export const buttonStyles = tv({
  base: [
    'inline-flex cursor-pointer items-center justify-center gap-1 rounded-sm border font-medium leading-tight transition-all',
    'hover:shadow-button',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent',
    'active:shadow-button active:inset-shadow-button',
    'disabled:pointer-events-none',
    '[&_svg]:shrink-0',
  ],
  variants: {
    variant: {
      primary: [
        'border-theme-accent bg-theme-accent text-theme-on-accent interactive-shade',
        'hover:bg-theme-accent-hover',
        'disabled:border-theme-muted disabled:bg-theme-sunken disabled:text-theme-muted',
      ],
      secondary: [
        'bg-theme-raised text-theme-primary interactive-shade',
        'disabled:bg-theme-base disabled:text-theme-muted',
      ],
      subtle: ['bg-theme-base text-theme-primary interactive-shade', 'disabled:text-theme-muted'],
      ghost: [
        'border-transparent bg-transparent text-theme-primary interactive-shade',
        'hover:shadow-none active:shadow-none active:inset-shadow-none',
        'disabled:text-theme-muted',
      ],
      link: [
        'h-auto border-transparent bg-transparent px-0 py-0 text-theme-accent underline-offset-4',
        'hover:underline hover:shadow-none active:shadow-none active:inset-shadow-none',
        'disabled:text-theme-muted disabled:no-underline',
      ],
      danger: [
        'border-intent-danger bg-intent-danger text-intent-danger interactive-shade',
        'disabled:text-theme-muted',
      ],
      warning: [
        'border-intent-warning bg-intent-warning text-intent-warning interactive-shade',
        'disabled:text-theme-muted',
      ],
      success: [
        'border-intent-success bg-intent-success text-intent-success interactive-shade',
        'disabled:text-theme-muted',
      ],
      info: ['border-intent-info bg-intent-info text-intent-info interactive-shade', 'disabled:text-theme-muted'],
    },
    size: {
      sm: `${controlHeightMap.sm} px-2 text-xs`,
      md: `${controlHeightMap.md} px-2.5 text-sm`,
      lg: `${controlHeightMap.lg} px-3 text-sm`,
      xl: `${controlHeightMap.xl} px-4 text-base`,
    },
    isDisabledLink: {
      true: 'pointer-events-none',
    },
    isIconOnly: {
      true: 'aspect-square p-1',
    },
  },
  compoundVariants: [
    // Для variant="link" сбрасываем высоту контролов, чтобы ссылка не ломала межстрочный интервал в тексте
    { variant: 'link', size: 'sm', className: 'h-auto px-0 text-xs' },
    { variant: 'link', size: 'md', className: 'h-auto px-0 text-sm' },
    { variant: 'link', size: 'lg', className: 'h-auto px-0 text-base' },
    { variant: 'link', size: 'xl', className: 'h-auto px-0 text-lg' },
    // Квадратные кнопки для IconOnly
    { isIconOnly: true, size: 'sm', className: `${controlSquareMap.sm} p-0` },
    { isIconOnly: true, size: 'md', className: `${controlSquareMap.md} p-0` },
    { isIconOnly: true, size: 'lg', className: `${controlSquareMap.lg} p-0` },
    { isIconOnly: true, size: 'xl', className: `${controlSquareMap.xl} p-0` },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export type ButtonVariants = VariantProps<typeof buttonStyles>;
