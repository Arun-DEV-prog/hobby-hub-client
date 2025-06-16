import React from 'react'
import Navber from '../components/Navber'
import Hero from '../components/Hero'
import Home from '../Pages/Home'
import { useNavigate } from 'react-router'
import Loading from '../components/Loading'

const MainLayout = () => {
  const {state}=useNavigate()
  return (
    <div className=' h-full bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300'>
       <Navber />
       
            <div className=' w-11/12 md:h-[500px] mx-auto mb-4'>
                <Hero />
            </div>

            <div className=' w-11/12 mx-auto mb-4  text-black dark:bg-gray-900 dark:text-white transition-colors duration-300'>
                  {state=='loading' ? <Loading/>:  <Home></Home>}
            </div>
   
    </div>
  )
}

export default MainLayout
