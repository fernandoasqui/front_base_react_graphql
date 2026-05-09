import { useState, type FormEvent } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@apollo/client/react';
import { Button } from '@/components/ui/button';
import { FormInput } from '@/components/FormInput';
import clsx from 'clsx';
import { CREATE_USER } from '@/graphql/user/mutations';
import type { CreateUserMutation } from '@/graphql/user/types';

const schema = z.object({
  email: z.email('Email inválido').nonempty('Email é obrigatório'),
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  lastname: z.string().min(3, 'Sobrenome deve ter pelo menos 3 caracteres'),
  country: z.string().min(2, 'País deve ter pelo menos 2 caracteres'),
  city: z.string().min(2, 'Cidade deve ter pelo menos 2 caracteres'),
  street: z.string().min(3, 'Rua deve ter pelo menos 3 caracteres'),
  number: z.string().min(1, 'Número é obrigatório'),
  phone: z.string().min(8, 'Telefone deve ter pelo menos 8 caracteres'),
  cpf: z.string().min(11, 'CPF deve ter pelo menos 11 caracteres'),
  password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
  confirmPassword: z.string().min(8, 'Confirmação de senha é obrigatória'),
});

export type RegisterFormValues = z.infer<typeof schema>;

export const RegisterformPage = () => {
  const [step, setStep] = useState(0);

  const [createUser, { loading, error }] =
    useMutation<CreateUserMutation>(CREATE_USER);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      lastname: '',
      phone: '',
      cpf: '',
      country: '',
      city: '',
      street: '',
      number: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const fieldLabels: Record<string, string> = {
    name: 'Nome',
    lastname: 'Sobrenome',
    phone: 'Telefone',
    cpf: 'CPF',
    country: 'País',
    city: 'Cidade',
    street: 'Rua',
    number: 'Número da residência',
    email: 'E-mail',
    password: 'Senha',
    confirmPassword: 'Confirme a senha',
  };

  const steps = [
    {
      label: 'Informações Pessoais',
      fields: ['name', 'lastname', 'phone', 'cpf'],
    },
    { label: 'Endereço', fields: ['country', 'city', 'street', 'number'] },
    { label: 'Login', fields: ['email', 'password', 'confirmPassword'] },
  ];

  const isLastStep = step === steps.length - 1;

  const onNext = async () => {
    const currentFields = steps[step].fields;
    const valid = await form.trigger(currentFields as any);
    if (valid) setStep((prev) => prev + 1);
  };

  const onPrev = () => setStep((prev) => prev - 1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (isLastStep) {
      form.handleSubmit(async (values: RegisterFormValues) => {
        try {
          const { data } = await createUser({
            variables: {
              name: values.name,
              email: values.email,
              password: values.password,
            },
          });

          if (data?.createUser) {
            alert(`Usuário ${data.createUser.name} cadastrado com sucesso!`);
            form.reset();
            setStep(0);
          }
        } catch (err) {
          console.error('Erro ao cadastrar usuário:', err);
        }
      })();
    } else {
      onNext();
    }
  };

  return (
    <FormProvider {...form}>
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-2 w-full bg-gray-200 rounded-full">
          <div
            className="h-2 bg-zinc-700 rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <p className="text-sm mt-1 text-gray-600 font-medium">
          {steps[step].label}
        </p>
      </div>

      {error && (
        <p className="text-red-500 text-sm mb-4 text-center">{error.message}</p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 relative min-h-[300px]"
      >
        {steps.map((s, index) => (
          <div
            key={s.label}
            className={clsx(
              'absolute inset-0 transition-opacity duration-500 space-y-6',
              step === index
                ? 'opacity-100 relative'
                : 'opacity-0 pointer-events-none'
            )}
          >
            {s.fields.map((fieldName) => (
              <FormInput
                key={fieldName}
                control={form.control}
                name={fieldName as any}
                label={fieldLabels[fieldName]}
                placeholder={`Digite ${fieldLabels[fieldName].toLowerCase()}`}
                type={
                  fieldName.toLowerCase().includes('password')
                    ? 'password'
                    : 'text'
                }
              />
            ))}
          </div>
        ))}

        {/* Botões */}
        <div className="flex justify-between relative w-full gap-x-4">
          {step > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={onPrev}
              className="flex-1"
            >
              Voltar
            </Button>
          )}
          <Button
            type="button"
            onClick={isLastStep ? handleSubmit : onNext}
            className="flex-1"
            disabled={loading}
          >
            {loading ? 'Cadastrando...' : isLastStep ? 'Cadastrar' : 'Próximo'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
