import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../Pages/Login";
import HomeLayout from "../layouts/HomeLayout";

const router=createBrowserRouter([
  {
     path: '/',
     Component:MainLayout,
     children:[
      {
        index:true,
        Component:HomeLayout,
      },
      {
       path:'/login',
       Component:Login
      }
     ]
  }
])

export default router;