import { Column } from '@/components/ReusableDataTable';

interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

export const userColumns: Column<User>[] = [
  { accessorKey: 'id', label: 'ID', exportable: true },
  { accessorKey: 'name', label: 'Nome', exportable: true },
  { accessorKey: 'email', label: 'Email', exportable: true },
  {
    accessorKey: 'status',
    label: 'Status',
    original: (row) => (row.status === 'active' ? 'Ativo' : 'Inativo'),
    exportable: true,
  },
  {
    label: 'Ações',
    isAction: true,
    original: (row) => (
      <div className="flex gap-2">
        <button onClick={() => alert(`Editar ${row.name}`)}>Editar</button>
        <button onClick={() => alert(`Deletar ${row.name}`)}>Deletar</button>
      </div>
    ),
  },
];
