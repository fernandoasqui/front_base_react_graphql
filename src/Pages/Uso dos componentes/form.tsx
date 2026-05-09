import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form } from '@/components/ui/form';
import { FormInput } from '@/components/FormInput';
import { FormCombobox } from '@/components/FormCombobox';

const schema = z.object({
  email: z.email().nonempty('Email is required'),
  role: z.number(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .nonempty('Password is required'),
});

export type LoginFomrValues = z.infer<typeof schema>;

export const LoginformPage = () => {
  const form = useForm<LoginFomrValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      role: 0,
    },
  });

  function onSubmit(values: LoginFomrValues) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormInput
          control={form.control}
          name="password"
          label="Senha"
          placeholder="Digite sua senha"
          type="password"
        />
        <FormCombobox
          control={form.control}
          name="role"
          label="Cargo"
          placeholder="Selecione um cargo"
          options={[
            { label: 'Administrador', value: 'admin' },
            { label: 'Usuário', value: 'user' },
            { label: 'Convidado', value: 'guest' },
          ]}
        />
      </form>
    </Form>
  );
};
