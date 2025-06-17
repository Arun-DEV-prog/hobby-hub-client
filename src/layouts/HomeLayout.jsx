import React from 'react'
import MainLayout from './MainLayout'
import { Outlet, useNavigate } from 'react-router'
import Hero from '../components/Hero'
import Home from '../Pages/Home'

const HomeLayout = () => {
     const {state}=useNavigate()
  return (
    <div>
      
            <div className=' w-11/12 md:h-[500px] mx-auto mb-4'>
                <Hero />
            </div>
             <div className=' w-11/12 mx-auto mb-4  text-black dark:bg-gray-900 dark:text-white transition-colors duration-300'>
                  {state=='loading' ? <Loading/>:  <Home></Home>}
            </div>
            
      
    </div>
  )
}

export default HomeLayout
