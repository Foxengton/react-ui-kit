import { Fragment, ReactNode } from 'react';

import { Text } from '../text';

import {
  Table,
  TableBody,
  TableCell,
  TableCol,
  TableColGroup,
  TableHead,
  TableHeadCell,
  type TableHeadCellProps,
  type TableProps,
  TableRow,
} from './table';

export interface TableBuilderHeaderColumn extends Omit<TableHeadCellProps, 'title'> {
  id: string;
  title: ReactNode;
}

export interface TableBuilderCol extends React.ComponentPropsWithoutRef<typeof TableCol> {
  id: string;
}

export interface TableBuilderProps<T> extends Omit<TableProps, 'children'> {
  /** Массив данных для рендера строк */
  data: readonly T[];
  /** Конфигурация колонок шапки */
  columns: readonly TableBuilderHeaderColumn[];
  /** Опциональная настройка ширины колонок через <colgroup> */
  colGroup?: readonly TableBuilderCol[];
  /** Класс для <tbody> */
  bodyClassName?: string;
  /** Заглушка, если массив data пуст */
  emptyState?: ReactNode;
  /** Render-prop для гибкого рендера строки (поддерживает Fragment для вложенных строк) */
  children: (row: T, index: number) => ReactNode;
}

export function TableBuilder<T>({
  data,
  columns,
  colGroup,
  bodyClassName,
  emptyState = 'Нет данных для отображения',
  children,
  ...tableProps
}: TableBuilderProps<T>) {
  return (
    <Table {...tableProps}>
      {colGroup && (
        <TableColGroup>
          {colGroup.map(({ id: colId, ...colProps }) => (
            <TableCol key={`col-${colId}`} {...colProps} />
          ))}
        </TableColGroup>
      )}

      <TableHead>
        <TableRow>
          {columns.map(({ id: columnId, title: columnTitle, ...columnProps }) => (
            <TableHeadCell key={columnId} {...columnProps}>
              {columnTitle}
            </TableHeadCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody className={bodyClassName}>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columns.length} align="center" className="py-6">
              {typeof emptyState === 'string' ? (
                <Text variant="caption" intent="muted">
                  {emptyState}
                </Text>
              ) : (
                emptyState
              )}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, rowIndex) => <Fragment key={rowIndex}>{children(row, rowIndex)}</Fragment>)
        )}
      </TableBody>
    </Table>
  );
}
