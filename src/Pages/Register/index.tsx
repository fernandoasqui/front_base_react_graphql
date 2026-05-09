import { RegisterformPage } from './form';
import background from '../../assets/cornered-stairs.svg';
import { useNavigate } from 'react-router-dom';

export const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="relative overflow-hidden min-h-screen flex items-center justify-center bg-zinc-400/50">
        {/* SVG de fundo */}
        <img
          src={background}
          alt="Fundo decorativo"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="bg-gray-50 backdrop-blur-md rounded-2xl shadow-xl p-10 w-96">
          <h1 className="text-3xl font-bold  text-center mb-6">Cadastre-se</h1>

          <RegisterformPage />

          <p className="text-sm  mt-6 text-center">
            Possui uma conta?{' '}
            <div
              className="text-blue-500 hover:underline"
              onClick={() => navigate('/login')}
            >
              Realizar login
            </div>
          </p>
        </div>
      </div>
    </>
  );
};
