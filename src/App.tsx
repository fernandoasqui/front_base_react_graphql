import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './Pages/Error/DefaultErrorPage';
import routes from './Routes/indexRoute';

function App() {
  const router = createBrowserRouter([
    { errorElement: <ErrorPage />, children: routes },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
