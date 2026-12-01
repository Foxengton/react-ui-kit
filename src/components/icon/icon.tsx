'use client';

import * as Heroicons16Solid from '@heroicons/react/16/solid';
import * as Heroicons20Solid from '@heroicons/react/20/solid';
import * as Heroicons24Outline from '@heroicons/react/24/outline';
import * as Heroicons24Solid from '@heroicons/react/24/solid';
import React from 'react';

import { iconStyles, type IconVariants } from './icon.variants';

const iconComponentMap = {
  sm: { solid: Heroicons16Solid, outline: Heroicons24Outline },
  md: { solid: Heroicons20Solid, outline: Heroicons24Outline },
  lg: { solid: Heroicons24Solid, outline: Heroicons24Outline },
};

export type IconName = keyof typeof Heroicons16Solid;

export type IconProps = {
  icon: IconName;
  outline?: boolean;
  className?: string;
  title?: string;
  size?: IconVariants['size'];
  disabled?: IconVariants['disabled'];
  intent?: IconVariants['intent'];
} & React.SVGProps<SVGSVGElement>;

export function Icon({ icon, size = 'sm', outline = false, intent, disabled = false, className = '', ...props }: IconProps) {
  const iconSet = iconComponentMap[size][outline ? 'outline' : 'solid'];
  const IconComponent = iconSet[icon];

  if (!IconComponent) return null;

  return (
    <IconComponent
      aria-hidden={!props.title || undefined}
      className={iconStyles({
        size,
        disabled,
        intent,
        isClickable: Boolean(props.onClick),
        className,
      })}
      {...props}
    />
  );
}
