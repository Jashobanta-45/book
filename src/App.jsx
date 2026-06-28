import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./Components/Header";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import AuthProvider from "./contextApi/AuthContext";
import Applocat from "./Components/Applocat";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Applocat/>   ,
     children:[
      {
        path:"/",
        element:<Home/>
      }
    ]
    ,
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
    path: "/profile",
    element: <Profile/>,
  },
]);

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
       <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />
    </AuthProvider>
  );
  
};

export default App;