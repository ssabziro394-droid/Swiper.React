import { createBrowserRouter, RouterProvider } from 'react-router';
import Layouts from './Layout/Layouts';
import Contant from './pages/contant';
import Booking from './pages/Booking';

export default function App() {

  const routeer = createBrowserRouter([
    {
      path: "/",
      element: <Layouts />,
      children: [
        {
          path:"/cont",
          element: <Contant />
        },
        {
          index:true,
          element: <Booking />
        }
      ]

    }
  ])

  return <RouterProvider router={routeer} />
}
