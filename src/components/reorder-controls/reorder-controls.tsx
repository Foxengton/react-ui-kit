'use client';

import { type ComponentPropsWithoutRef, useContext } from 'react';

import { ButtonGroup, ButtonGroupVariants, ButtonVariants } from '../button';
import { FieldContext } from '../field';
import { IconButton } from '../icon-button';

export type ReorderControlsProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  /** Текущий индекс элемента */
  index: number;
  /** Общее количество элементов в списке */
  total: number;
  /** Коллбэк перемещения: передаёт старый и новый индексы */
  onMove: (from: number, to: number) => void;
  /** Ориентация кнопок (вверх/вниз для списков или влево/вправо для вкладок) */
  orientation?: ButtonGroupVariants['orientation'];
  size?: ButtonVariants['size'];
  variant?: ButtonVariants['variant'];
  disabled?: boolean;
};

export const ReorderControls = ({
  index,
  total,
  onMove,
  orientation = 'vertical',
  size = 'sm',
  disabled,
  className,
  ...props
}: ReorderControlsProps) => {
  const fieldCtx = useContext(FieldContext);
  const isDisabled = Boolean(disabled || fieldCtx?.disabled);

  if (total <= 1) return null;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const prevIcon = orientation === 'vertical' ? 'ChevronUpIcon' : 'ChevronLeftIcon';
  const nextIcon = orientation === 'vertical' ? 'ChevronDownIcon' : 'ChevronRightIcon';
  const prevLabel = orientation === 'vertical' ? 'Переместить выше' : 'Переместить левее';
  const nextLabel = orientation === 'vertical' ? 'Переместить ниже' : 'Переместить правее';

  return (
    <ButtonGroup size={size} attached className={className} {...props}>
      <IconButton
        icon={prevIcon}
        disabled={isDisabled || isFirst}
        title={prevLabel}
        aria-label={prevLabel}
        onClick={e => {
          e.stopPropagation();
          onMove(index, index - 1);
        }}
      />
      <IconButton
        icon={nextIcon}
        disabled={isDisabled || isLast}
        title={nextLabel}
        aria-label={nextLabel}
        onClick={e => {
          e.stopPropagation();
          onMove(index, index + 1);
        }}
      />
    </ButtonGroup>
  );
};

ReorderControls.displayName = 'ReorderControls';

export function moveArrayItem<T>(items: readonly T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length || from === to) return [...items];

  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
