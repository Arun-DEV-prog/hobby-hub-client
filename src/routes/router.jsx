import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../Pages/Login";
import HomeLayout from "../layouts/HomeLayout";
import Register from "../Pages/Register";
import CreateGroup from "../Pages/CreateGroup";
import Allgroups from "../Pages/Allgroups";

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
      },{
        path:'/register',
        Component:Register
      },
      {
        path:'/creatgroup',
        Component:CreateGroup
      },
      {
        path:'/allgroups',
        Component:Allgroups
      }
     ]
  }
])

export default router;