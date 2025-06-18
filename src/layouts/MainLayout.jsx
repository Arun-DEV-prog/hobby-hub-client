import React from 'react'
import Navber from '../components/Navber'
import Hero from '../components/Hero'
import Home from '../Pages/Home'
import { Outlet } from 'react-router'
import Loading from '../components/Loading'
import Footer from '../components/Footer'

const MainLayout = () => {
 
  return (
    <div className=' h-full bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300'>
       <Navber />
       

          <div className=' min-h-screen'>
             <Outlet /> 
          </div>

          <Footer/>
           
   
    </div>
  )
}

export default MainLayout
