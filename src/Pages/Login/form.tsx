import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FormInput } from '@/components/FormInput';
import { FormCombobox } from '@/components/FormCombobox';
import { Button } from '@/components/ui/button';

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
        <div className=" space-y-6 w-80   rounded-lg">
          <FormInput
            control={form.control}
            name="email"
            label="E-mail"
            placeholder="Digite seu e-mail"
            type="email"
          />

          <FormInput
            control={form.control}
            name="password"
            label="Senha"
            placeholder="Digite sua senha"
            type="password"
          />

          <Button type="submit" className="w-full">
            {' '}
            Entrar
          </Button>
        </div>
      </form>
    </Form>
  );
};
