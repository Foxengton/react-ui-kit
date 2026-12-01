'use client';

import React, { ReactElement, ReactNode, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { tooltipStyles, type TooltipVariants } from './tooltip.variants';

export type TooltipProps = Omit<TooltipVariants, 'visible'> & {
  /** Текст или JSX-содержимое подсказки */
  content: ReactNode;
  /** Триггер (кнопка, иконка, бейдж) */
  children: ReactElement;
  /** Задержка перед показом в мс (по умолчанию 250ms) */
  delay?: number;
  /** Отступ от элемента в пикселях */
  offset?: number;
  /** Принудительно отключить тултип */
  disabled?: boolean;
  className?: string;
};

export function Tooltip({ content, children, side = 'top', delay = 250, offset = 6, disabled = false, className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useId();

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    switch (side) {
      case 'top':
        setCoords({ top: rect.top - offset, left: rect.left + rect.width / 2 });
        break;
      case 'bottom':
        setCoords({ top: rect.bottom + offset, left: rect.left + rect.width / 2 });
        break;
      case 'left':
        setCoords({ top: rect.top + rect.height / 2, left: rect.left - offset });
        break;
      case 'right':
        setCoords({ top: rect.top + rect.height / 2, left: rect.right + offset });
        break;
    }
  };

  const handleOpen = () => {
    if (disabled || !content) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      updatePosition();
      setOpen(true);
    }, delay);
  };

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, side]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (disabled || !content) {
    return children;
  }

  return (
    <>
      <span
        ref={triggerRef}
        aria-describedby={open ? tooltipId : undefined}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
        className="inline-flex shrink-0"
      >
        {children}
      </span>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            style={{ top: coords.top, left: coords.left }}
            className={tooltipStyles({ side, visible: open, className })}
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
}

Tooltip.displayName = 'Tooltip';
