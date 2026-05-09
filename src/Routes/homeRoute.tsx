import { protectedLoader } from '../Loaders/protectedLoader';
import { UserNotRegistered } from '../Pages/Error/UserNotRegistered';
import { HomePage } from '../Pages/Home';

const homeRoutes = [
  {
    path: '/',
    element: <HomePage />,
    //loader: protectedLoader, // torna a rota privada
    errorElement: <UserNotRegistered />,
  },
];

export default homeRoutes;
