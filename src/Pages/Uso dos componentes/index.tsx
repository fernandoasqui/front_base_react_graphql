import { ReusableComboBox } from '@/components/ReusableCombobox';
import { LoginformPage } from './form';
import { useState } from 'react';
import { ReusableDataTable } from '@/components/ReusableDataTable';
import { userColumns } from './columns';

interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

export const LoginPage = () => {
  const [filter, setFilter] = useState<string | null>(null);

  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'Alice', email: 'alice@mail.com', status: 'active' },
    { id: 2, name: 'Bob', email: 'bob@mail.com', status: 'inactive' },
    { id: 3, name: 'Carol', email: 'carol@mail.com', status: 'active' },
  ]);

  return (
    <>
      <div className="bg-green-300">Login Page</div>
      <LoginformPage />
      combo select
      <ReusableComboBox
        options={[
          { label: 'Todos', value: 'all' },
          { label: 'Ativos', value: 'active' },
          { label: 'Inativos', value: 'inactive' },
        ]}
        placeholder="Filtrar por status"
        onChange={(value) => setFilter(value)}
      />
      <div className=" mb-4">tabela</div>
      <ReusableDataTable data={users} columns={userColumns} keyAccessor="id" />
    </>
  );
};
