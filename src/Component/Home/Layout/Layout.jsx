import React from 'react'
import Navebar from './../Navbar/Navebar';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
        <Navebar/>
       <div className='w-[80%] mx-auto  h-screen flex justify-center items-center flex-wrap'>  
        <Outlet/>
      </div>
    
    </>
  )
}
