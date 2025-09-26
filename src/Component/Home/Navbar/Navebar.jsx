import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import image1 from"../../../assets/image-avatar.png"
import { AddCardsContext } from '../../../Context/ContextAddcards'

export default function Navebar() {
 const { displaycards}=   useContext(AddCardsContext)

 
  return (
    <>
       


<nav class="  border-gray-200 dark:border-gray-600 dark:bg-gray-900  ">
   <div className='w-110 flex items-center justify-between md:w-[80%] mx-auto shadow-lg py-2'>
     <div class="flex  w-full  items-center md:justify-between md:w-fit   p-4">
      <button data-collapse-toggle="mega-menu-full" type="button" class="mx-2 inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="mega-menu-full" aria-expanded="false">
            <span class="sr-only">Open main menu</span>
            <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
        </button>
        
            
            <Link to={"/"} class="self-center text-2xl font-bold whitespace-nowrap dark:text-white ">Sneakers</Link>
       
        
        <div id="mega-menu-full" class="ml-15  items-center justify-between font-medium hidden w-full md:flex md:w-auto md:order-1">
            <ul class="flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                <li>
                    <Link href="#" class="block  text-gray-500 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-700 " aria-current="page">Collection</Link>
                </li>
                
                <li>
                    <Link href="#" class="block py-2 px-3 text-gray-500 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-200">Men</Link>
                </li>
                <li>
                    <Link href="#" class="block py-2 px-3 text-gray-500 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-700">Women</Link>
                </li>
                 <li>
                    <Link to={"/about"} class="block py-2 px-3 text-gray-500 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-700">About</Link>
                </li>
                <li>
                    <Link href="#" class="block py-2 px-3 text-gray-500 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-700">Contact</Link>
                </li>
            </ul>
        </div>
    </div>
    <div className='flex items-center'>
      <div for="cars" className='cursor-pointer' onClick={ displaycards}><i class="fa-solid fa-cart-shopping mx-5 " ></i>

             

            
      
      </div>
      <img src={image1} className='md:block md:w-12 md:mr-3 hidden' alt="" />
    </div>
    </div>
</nav>




    
    </>
  )
}
