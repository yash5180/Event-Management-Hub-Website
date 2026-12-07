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
    path: "/events/:id",
    element: <Layout />,
    children: [
      {
        path: "/events/:id",
        element: <ViewDetails />,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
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
