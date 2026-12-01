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

export function Button({
  as = 'button',
  variant,
  size,
  startIcon,
  endIcon,
  loading = false,
  loadingText,
  children,
  className = '',
  disabled = false,
  ...props
}: ButtonProps) {
  const groupContext = useContext(ButtonGroupContext);
  const formContext = useFormContext();

  const effectiveVariant = variant ?? groupContext?.variant;
  const effectiveSize = size ?? groupContext?.size;
  const isLinkType = as === 'link' || as === 'a';
  const isDisabled = disabled || loading || Boolean(formContext?.disabled);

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

  if (as === 'link') {
    const { href, ...linkProps } = props as ButtonAsLink;
    return (
      <Link
        href={href}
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

  if (as === 'a') {
    const { href, ...anchorProps } = props as ButtonAsAnchor;
    return (
      <a
        href={href}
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

  return (
    <button
      type={(props as ButtonAsButton).type ?? 'button'}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...(props as ButtonAsButton)}
    >
      {content}
    </button>
  );
}
