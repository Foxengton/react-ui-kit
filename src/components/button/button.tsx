'use client';

import Link, { LinkProps } from 'next/link';
import React, { useContext } from 'react';

import { useFormContext } from '../form';
import { Spinner } from '../spinner';

import { ButtonGroupContext } from './button-group';
import { buttonStyles, ButtonVariants } from './button.variants';

export type ButtonType = 'button' | 'link' | 'a';

type CommonProps = {
  variant?: ButtonVariants['variant'];
  size?: ButtonVariants['size'];
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  loading?: boolean;
  loadingText?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps & {
  as?: 'button';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonAsLink = CommonProps & {
  as: 'link';
  disabled?: boolean;
  title?: string;
} & Omit<LinkProps, 'as'>;

type ButtonAsAnchor = CommonProps & {
  as: 'a';
  disabled?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

/**
 * Отбрасывает служебный проп `as`, чтобы его литеральное значение не попало в DOM-атрибуты целевого тега (Link / a / button).
 */
function stripAsProp<T extends { as?: unknown }>({ as: _as, ...rest }: T): Omit<T, 'as'> {
  return rest;
}

/**
 * Оборачивает пользовательский `onClick` ссылки-кнопки: при `isDisabled` нативный тег `a` не поддерживает `disabled`,
 * поэтому блокируем переход по `href` и вызов пользовательского обработчика через `preventDefault` / `stopPropagation`.
 */
function createGuardedLinkClick(
  onClick: React.MouseEventHandler<HTMLAnchorElement> | undefined,
  isDisabled: boolean,
): React.MouseEventHandler<HTMLAnchorElement> {
  return event => {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };
}

export function Button({
  variant,
  size,
  startIcon,
  endIcon,
  loading = false,
  loadingText,
  children,
  className = '',
  disabled = false,
  ...rest
}: ButtonProps) {
  const groupContext = useContext(ButtonGroupContext);
  const formContext = useFormContext();

  const as = rest.as ?? 'button';
  const isLinkType = as === 'link' || as === 'a';
  const isDisabled = disabled || loading || Boolean(formContext?.disabled);

  const effectiveVariant = variant ?? groupContext?.variant;
  const effectiveSize = size ?? groupContext?.size;

  const effectiveStartIcon = loading ? <Spinner variant="ring" size="xs" /> : startIcon;
  const effectiveChildren = loading && loadingText !== undefined ? loadingText : children;
  const isIconOnly = Boolean((effectiveStartIcon || endIcon) && !effectiveChildren);

  const classes = buttonStyles({
    variant: effectiveVariant,
    size: effectiveSize,
    isDisabledLink: isLinkType && isDisabled,
    isIconOnly,
    className,
  });

  const content = (
    <>
      {effectiveStartIcon}
      {effectiveChildren}
      {!loading && endIcon}
    </>
  );

  // Сужение по дискриминанту `as`: `rest` сохраняет проп `as`, поэтому TypeScript сам выводит конкретный тип без приведения.
  if (rest.as === 'link') {
    const { href, onClick, ...linkProps } = stripAsProp(rest);
    return (
      <Link
        href={href}
        onClick={createGuardedLinkClick(onClick, isDisabled)}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        className={classes}
        {...linkProps}
      >
        {content}
      </Link>
    );
  }

  if (rest.as === 'a') {
    const { href, onClick, ...anchorProps } = stripAsProp(rest);
    return (
      <a
        href={href}
        onClick={createGuardedLinkClick(onClick, isDisabled)}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        className={classes}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const { type, ...buttonProps } = stripAsProp(rest);

  return (
    <button type={type ?? 'button'} disabled={isDisabled} aria-busy={loading || undefined} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
