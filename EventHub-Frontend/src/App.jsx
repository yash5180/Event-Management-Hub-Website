import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Start from "./components/Start";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ViewDetails from "./components/ViewDetails";
import Layout from "./components/Layout";
import AllEvent from "./components/AllEvent";
import Billing from "./components/Billing";
import SearchEvent from "./components/SearchEvent";
import Dashboard from "./components/Dashboard";
import MyEvents from "./components/MyEvents";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Start />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/events/:id",
        element: <ViewDetails />,
      },
      {
        path: "/searchEvent",
        element: <SearchEvent />,
      },
      {
        path: "/events/bill",
        element: <Billing />,
      },
      {
        path: "/events/allevents",
        element: <AllEvent />,
      },
      {
        path:"/events/dashboard",
        element:<Dashboard/>
      },
      {
        path:'/events/myevents',
        element:<MyEvents/>
      }
    ],
  },
]);
const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
