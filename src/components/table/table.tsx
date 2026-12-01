'use client';

import { ComponentPropsWithRef, createContext, useContext } from 'react';

import { tableStyles, type TableVariants } from './table.variants';

type TableContextValue = {
  styles: ReturnType<typeof tableStyles>;
  variant?: TableVariants['variant'];
  stickyHeader?: boolean;
};

const TableContext = createContext<TableContextValue | null>(null);

function useTableContext(tagName: string) {
  const context = useContext(TableContext);
  if (!context) {
    throw new Error(`${tagName} must be rendered within a <Table /> component`);
  }
  return context;
}

export type TableProps = ComponentPropsWithRef<'table'> &
  Pick<TableVariants, 'variant' | 'stickyHeader'> & {
    wrapperClassName?: string;
  };

export const Table = ({ className, wrapperClassName, variant = 'light', stickyHeader = false, children, ...props }: TableProps) => {
  const styles = tableStyles({ variant, stickyHeader });

  return (
    <TableContext.Provider value={{ styles, variant, stickyHeader }}>
      <div className={styles.wrapper({ className: wrapperClassName })}>
        <table className={styles.base({ className })} {...props}>
          {children}
        </table>
      </div>
    </TableContext.Provider>
  );
};

export const TableHead = ({ className, children, ...props }: ComponentPropsWithRef<'thead'>) => {
  const { styles } = useTableContext('TableHead');
  return (
    <thead className={styles.thead({ className })} {...props}>
      {children}
    </thead>
  );
};

export const TableBody = ({ className, children, ...props }: ComponentPropsWithRef<'tbody'>) => {
  const { styles } = useTableContext('TableBody');
  return (
    <tbody className={styles.tbody({ className })} {...props}>
      {children}
    </tbody>
  );
};

export const TableColGroup = ({ className, children, ...props }: ComponentPropsWithRef<'colgroup'>) => (
  <colgroup className={className} {...props}>
    {children}
  </colgroup>
);

export const TableCol = ({ className, ...props }: ComponentPropsWithRef<'col'>) => <col className={className} {...props} />;

const RowContext = createContext<{ depth?: TableVariants['depth'] }>({});

export type TableRowProps = ComponentPropsWithRef<'tr'> & {
  depth?: TableVariants['depth'];
};

export const TableRow = ({ className, children, depth, ...props }: TableRowProps) => {
  const { styles } = useTableContext('TableRow');

  return (
    <RowContext.Provider value={{ depth }}>
      <tr className={styles.tr({ className })} {...props}>
        {children}
      </tr>
    </RowContext.Provider>
  );
};

export type TableHeadCellProps = Omit<ComponentPropsWithRef<'th'>, 'align'> & {
  align?: TableVariants['align'];
};

export const TableHeadCell = ({ className, align, children, ...props }: TableHeadCellProps) => {
  const { styles, variant, stickyHeader } = useTableContext('TableHeadCell');

  return (
    <th scope="col" className={styles.th({ variant, stickyHeader, align, className })} {...props}>
      {children}
    </th>
  );
};

export type TableCellProps = Omit<ComponentPropsWithRef<'td'>, 'align' | 'valign'> & {
  align?: TableVariants['align'];
  valign?: TableVariants['valign'];
  intent?: TableVariants['intent'];
  mono?: boolean;
};

export const TableCell = ({ className, align, valign, intent, mono, children, ...props }: TableCellProps) => {
  const { styles, variant } = useTableContext('TableCell');
  const { depth } = useContext(RowContext);

  return (
    <td
      className={styles.td({
        variant,
        align,
        valign,
        intent,
        mono,
        depth,
        className,
      })}
      {...props}
    >
      {children}
    </td>
  );
};

Table.displayName = 'Table';
TableHead.displayName = 'TableHead';
TableBody.displayName = 'TableBody';
TableRow.displayName = 'TableRow';
TableHeadCell.displayName = 'TableHeadCell';
TableCell.displayName = 'TableCell';
