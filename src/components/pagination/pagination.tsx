'use client';

import { ComponentPropsWithoutRef, useMemo } from 'react';

import { Button } from '../button';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { IconButton } from '../icon-button';

import { paginationStyles, type PaginationVariants } from './pagination.variants';

export interface PaginationProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'children'>, Pick<PaginationVariants, 'size'> {
  /** Текущая активная страница (1-indexed) */
  currentPage: number;
  /** Общее количество страниц */
  totalPages: number;
  /** Коллбек при смене страницы */
  onPageChange: (page: number) => void;
  /** Количество отображаемых страниц вокруг текущей */
  siblingsCount?: number;
}

export const Pagination = ({ currentPage = 1, totalPages, onPageChange, siblingsCount = 1, size = 'md', className, ...props }: PaginationProps) => {
  const styles = paginationStyles({ size });

  const paginationRange = useMemo(() => {
    const totalPageNumbers = siblingsCount * 2 + 5;

    if (totalPageNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingsCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingsCount, totalPages);

    const showLeftEllipsis = leftSiblingIndex > 3;
    const showRightEllipsis = rightSiblingIndex < totalPages - 2;

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftItemCount = 3 + 2 * siblingsCount;
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, '...', totalPages];
    }

    if (showLeftEllipsis && !showRightEllipsis) {
      const rightItemCount = 3 + 2 * siblingsCount;
      const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + i + 1);
      return [1, '...', ...rightRange];
    }

    if (showLeftEllipsis && showRightEllipsis) {
      const middleRange = Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i);
      return [1, '...', ...middleRange, '...', totalPages];
    }

    return [];
  }, [currentPage, totalPages, siblingsCount]);

  if (totalPages <= 1) return null;

  return (
    <Flex as="nav" align="center" justify="center" gap={1} aria-label="Пагинация" className={styles.base({ className })} {...props}>
      <IconButton
        icon="ChevronLeftIcon"
        variant="secondary"
        size={size}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Предыдущая страница"
        className={styles.button()}
      />

      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === '...') {
          return (
            <span key={`ellipsis-${idx}`} className={styles.ellipsis()}>
              <Icon icon="EllipsisHorizontalIcon" size="sm" intent="muted" />
            </span>
          );
        }

        const isCurrent = currentPage === pageNumber;

        return (
          <Button
            key={`page-${pageNumber}`}
            type="button"
            variant={isCurrent ? 'primary' : 'secondary'}
            size={size}
            onClick={() => onPageChange(Number(pageNumber))}
            aria-current={isCurrent ? 'page' : undefined}
            className={styles.button()}
          >
            {pageNumber}
          </Button>
        );
      })}

      <IconButton
        icon="ChevronRightIcon"
        variant="secondary"
        size={size}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Следующая страница"
        className={styles.button()}
      />
    </Flex>
  );
};

Pagination.displayName = 'Pagination';
