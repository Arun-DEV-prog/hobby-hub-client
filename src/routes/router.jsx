import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../Pages/Login";
import HomeLayout from "../layouts/HomeLayout";
import Register from "../Pages/Register";
import CreateGroup from "../Pages/CreateGroup";
import Allgroups from "../Pages/Allgroups";
import Loading from "../components/Loading";
import GroupDetails from "../Pages/GroupDetails";
import MyGroups from "../Pages/MyGroups";
import Updategroups from "../Pages/Updategroups";
import PrivateRoutes from "../context/PrivateRoutes";
import Root2 from "../layouts/Root2";
import { Component } from "react";
import Error from "../components/Error";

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
        element:<PrivateRoutes>
              <CreateGroup />
        </PrivateRoutes>
      },
      {
        path:'/allgroups',
        loader:()=>fetch("https://hobbyhub-server-lovat.vercel.app/allgroups"),
        hydrateFallbackElement:Loading,
        Component:Allgroups
      },
      {
        path:'/allgroups/:id',
        hydrateFallbackElement:Loading,
        loader:()=>fetch("https://hobbyhub-server-lovat.vercel.app/allgroups"),
        element:<PrivateRoutes>
             <GroupDetails />
        </PrivateRoutes>
      },
      {
        path:'/mygroup',
        element:<PrivateRoutes>
             <MyGroups />
        </PrivateRoutes>
      },
      {
        path:'/updategroup/:id',
        hydrateFallbackElement:Loading ,
        loader:({params})=>fetch(`https://hobbyhub-server-lovat.vercel.app/allgroups/${params.id}`),
        Component:Updategroups
      }
     ]
  },{
    element:<Root2></Root2>,
    children:[
      {path:'/*',
        Component:Error
      },
      
    ]
  }
])

export default router;