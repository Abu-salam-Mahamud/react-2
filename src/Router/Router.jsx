import { createBrowserRouter} from 'react-router'
import Mainroot from '../MainLayout/Mainroot';
import HomePage from '../Pages/HomePage';
import Authlog from '../Pages/Login/Authlog';
import Register from '../Pages/Login/Register';





export const router = createBrowserRouter([
  { 
    path: "/",
  Component: Mainroot,
    children: [
      { index: true, 
        Component:HomePage
      },
      {
        path: "login",
        Component: Authlog
      },
       {
        path: "register",
        Component: Register
      },
    ],
},
]);