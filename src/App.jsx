import Layout from './layouts/Layout'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import Login from './pages/login/Login';
import Department from './pages/department/Department';
import DepartmentInfo from './pages/department/DepartmentInfo';


function App() {

  const routes = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "/department",
          element: <Department />,
          // children: [
          //   {
          //     path: ":id",
          //     element: <DepartmentInfo />
          //   }
          // ]
        },
        {
          path: "/department/:id",
          element: <DepartmentInfo />
        }
      ]
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App
