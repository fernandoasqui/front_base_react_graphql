import { LogoutPage } from '@/Pages/Logout';
import { LoginPage } from '../Pages/Login';
import { RegisterPage } from '@/Pages/Register';

const loginRoutes = [
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/logout',
    element: <LogoutPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
];

export default loginRoutes;
