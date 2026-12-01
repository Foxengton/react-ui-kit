import { ComponentPropsWithoutRef, CSSProperties } from 'react';

import { Flex } from '../flex';
import { TableCell, TableRow } from '../table';

import { skeletonStyles, type SkeletonVariants } from './skeleton.variants';

export type SkeletonProps = ComponentPropsWithoutRef<'div'> &
  SkeletonVariants & {
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
  };

export function Skeleton({ variant, shape, width, height, style, className, ...props }: SkeletonProps) {
  return <div aria-hidden="true" style={{ width, height, ...style }} className={skeletonStyles({ variant, shape, className })} {...props} />;
}

export type SkeletonTextProps = {
  /** Количество строк текста (по умолчанию 3) */
  lines?: number;
  variant?: SkeletonVariants['variant'];
  className?: string;
};

export function SkeletonText({ lines = 3, variant, className }: SkeletonTextProps) {
  return (
    <Flex direction="col" gap={1} fullWidth className={className}>
      {Array.from({ length: lines }, (_, index) => {
        const isLast = index === lines - 1 && lines > 1;
        return <Skeleton key={index} variant={variant} shape="text" className={isLast ? 'w-3/4' : 'w-full'} />;
      })}
    </Flex>
  );
}

export type SkeletonTableRowsProps = {
  /** Количество заглушечных строк (по умолчанию 5) */
  rows?: number;
  /** Количество колонок в строке */
  columns: number;
  variant?: SkeletonVariants['variant'];
};

export function SkeletonTableRows({ rows = 5, columns, variant }: SkeletonTableRowsProps) {
  return (
    <>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <TableRow key={`skeleton-row-${rowIndex}`}>
          {Array.from({ length: columns }, (_, colIndex) => (
            <TableCell key={`skeleton-cell-${rowIndex}-${colIndex}`}>
              <Skeleton variant={variant} shape="text" className={colIndex === 0 ? 'w-4/5' : 'w-full'} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

Skeleton.displayName = 'Skeleton';
SkeletonText.displayName = 'SkeletonText';
SkeletonTableRows.displayName = 'SkeletonTableRows';
