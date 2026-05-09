import { LoginformPage } from './form';
import background from '../../assets/cornered-stairs.svg';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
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
          <h1 className="text-3xl font-bold  text-center mb-6">Entrar</h1>

          <LoginformPage />

          <p className="text-sm  mt-6 text-center">
            Não possui uma conta?{' '}
            <div
              onClick={() => navigate('/register')}
              className="text-blue-500 hover:underline"
            >
              Cadastre-se
            </div>
          </p>
        </div>
      </div>
    </>
  );
};
