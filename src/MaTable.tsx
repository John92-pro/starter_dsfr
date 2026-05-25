import { useState } from 'react';

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table';

type RowData = {
  nom: string;
  age: number;
  ville: string;
};

const data: RowData[] = [
  {
    nom: 'Jean',
    age: 32,
    ville: 'Paris',
  },
  {
    nom: 'Alice',
    age: 28,
    ville: 'Lyon',
  },
  {
    nom: 'Marc',
    age: 41,
    ville: 'Marseille',
  },
];

export function DsfrTanstackTable() {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns: ColumnDef<RowData>[] = [
    {
      accessorKey: 'nom',
      header: 'Nom',
    },
    {
      accessorKey: 'age',
      header: 'Âge',
    },
    {
      accessorKey: 'ville',
      header: 'Ville',
    },
  ];

  const table = useReactTable({
    data,
    columns,

    state: {
      sorting,
    },

    onSortingChange: setSorting,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="fr-table">
      <table>
        <caption>Utilisateurs</caption>

        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted();

                return (
                  <th key={header.id}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    <button
                      type="button"
                      className="fr-btn fr-btn--sm fr-btn--tertiary"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {!sorted && '↑↓'}
                      {sorted === 'asc' && ' ↑'}
                      {sorted === 'desc' && ' ↓'}
                    </button>
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
