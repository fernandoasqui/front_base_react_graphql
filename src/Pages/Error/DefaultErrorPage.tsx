import { useRouteError } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="mx-auto w-full text-center mt-10 text-xl">
      <h1>Ops! Algo deu errado.</h1>
    </div>
  );
}
