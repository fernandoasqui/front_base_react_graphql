import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState, useMemo, ReactNode } from 'react';
import { saveAs } from 'file-saver';

export interface Column<T> {
  accessorKey?: keyof T; // pode ser omitido para colunas de ação
  label: string;
  original?: (row: T) => ReactNode;
  exportable?: boolean;
  isAction?: boolean;
}

interface ReusableDataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyAccessor?: keyof T;
  filterPlaceholder?: string;
}

export function ReusableDataTable<T extends Record<string, any>>({
  data,
  columns,
  keyAccessor,
  filterPlaceholder = 'Pesquisar...',
}: ReusableDataTableProps<T>) {
  const [filter, setFilter] = useState('');

  const defaultKey =
    keyAccessor ?? columns.find((col) => col.accessorKey)?.accessorKey;

  const filteredData = useMemo(() => {
    if (!filter) return data;
    const lowerFilter = filter.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        if (col.isAction) return false; // ignorar colunas de ação na busca
        const value = col.original ? col.original(row) : row[col.accessorKey!];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(lowerFilter);
      })
    );
  }, [data, filter, columns]);

  const handleExport = () => {
    const exportColumns = columns.filter((col) => col.exportable);
    const csv = [
      exportColumns.map((col) => col.label).join(','),
      ...filteredData.map((row) =>
        exportColumns
          .map((col) => {
            const value = col.original
              ? col.original(row)
              : row[col.accessorKey!];
            return `"${String(value ?? '')}"`;
          })
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'export.csv');
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Input
          placeholder={filterPlaceholder}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-1/2"
        />
        <Button onClick={handleExport} size="sm">
          Exportar CSV
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col, idx) => (
              <TableHead key={idx}>{col.label}</TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredData.map((row) => (
            <TableRow
              key={String(defaultKey ? row[defaultKey] : JSON.stringify(row))}
            >
              {columns.map((col, idx) => (
                <TableCell key={idx}>
                  {col.original
                    ? col.original(row)
                    : col.accessorKey
                      ? row[col.accessorKey]
                      : null}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
