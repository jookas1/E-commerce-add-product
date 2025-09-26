import React, { useContext, useEffect, useState } from 'react'
import image1 from'../../assets/image-product-1-thumbnail.jpg'
import image2 from'../../assets/image-product-2.jpg'
import image3 from'../../assets/image-product-3.jpg'
import image4 from'../../assets/image-product-4.jpg'
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { AddCardsContext } from './../../Context/ContextAddcards';




export default function Home() {
  const { icons,finaly}=   useContext(AddCardsContext)
  const [card, setcard] = useState(() => {
    
    return localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [];
  })
  const [count, setcount] = useState(0)
  const [cureent, setcureent] = useState(0)
  const [image, setimage] = useState()
  const [ispage, setpage] = useState(false)
  const images=[image1,image2,image3,image4]
  
   
  
 
     useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(card))
  }, [card])
    
 
 

function addCarddd(){
 let x 
if(count !=0){
  const newcards={
 
  image:images[cureent],
  price:125,
  cc:count
 }
 x=newcards
}else{
  alert("0 is not valid")
}

 
 
 setcard(prevCards => [...prevCards, x])

 setcount(0)

}
console.log(card);


function display(i){
  setcureent(i)
}




function decrement(){
  
  if(count<1){
    setcount(0)
  }else{
    setcount(count-1)
  }
}



function increment(){
  setcount(count+1)
}

  function page(){
    setpage(false)
    // console.log(e.target);
    
    
    
  }
  function catchimage(e,i){
    // console.log(e.target.src);
     setpage(true)
    setimage(images[i])
    setcureent(i)
    console.log(i);
    
   
  }function movenext(c){
    console.log("jj",);
    catchimage(null,(c+1) % images.length)
    
  
   
  }function moveprev(c){
      catchimage(null,(c-1+images.length)%images.length)
  }
  
  console.log(cureent);
  

  return (
   <>
        <div className='parent md:flex  w-full justify-around items-center h-full py-3 '>
          <div className='left '>
            <div className=''>
              <img src={images[cureent]} onClick={()=>{catchimage(null,0)}} className='w-full   md:w-100 bg-amber-300 rounded-lg cursor-pointer' alt="" />
              
              <div className='hidden md:flex justify-between my-4'>
                
                
                <img src={image1}  onClick={function(){display(0)}}   className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image2} onClick={function(){display(1)}}  className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image3} onClick={function(){display(2)}}  className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image4} onClick={function(){display(3)}}  className='w-20 rounded-lg cursor-pointer' alt="" />
              </div>

            </div>
          </div>
          <div className='right md:w-[50%] w-full md:mb-20 py-3'>
            <div className='my-5'>
              <p className='my-2'>SNEAKER COMPANY</p>
              <h2 className=' w-90 text-4xl font-bold'>Fall Limited Edition Sneakers</h2>
            </div>
            <div className='my-9'>
              <p className='w-100 mb-5'>These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they 'll withstand everything the weater can offer.</p>
              <p className='text-xl font-bold'>$125.00 <span className=' bg-black px-1 text-white rounded-sm text-lg ml-2'>50%</span></p>
              <s>$250.00</s>
            </div>
            <div>
             <div className=' flex w-100 items-center justify-around '> 
              <div className='flex w-25 bg-[#F9F9FD] rounded-lg items-center'>
                <button className=' text-4xl px-2 text-[#FF7D1B] cursor-pointer'onClick={decrement} >-</button>
                <p className='text-lg px-2 translate-y-1'>{count}</p>
                <button className='text-4xl  px-2 text-[#FF7D1B] cursor-pointer' onClick={increment}>+</button>
              </div>
              <h5 onClick={addCarddd} className='bg-[#FF7D1B] py-3 px-9 rounded-lg cursor-pointer'>
                <i class="fa-solid fa-cart-shopping mx-5" ></i>
                Add to Cart
                
              </h5>
             </div> 
            </div>
          </div>
        </div>
        
         {ispage ?<div className='mb-65  absolute md:h-screen md:w-full md:mb-1 md:bg-gradient-to-b from-black/40 to-black/40 z-10 flex items-center justify-center flex-col '>
          <div className='w-65 mb-35  mt-7  sm:mt-70   md:w-110 md:mb-0 md:mt-0  relative'>
            <img src={images[cureent]} className='w-70 md:w-full'  alt="" />
            <div className='w-fit ' onClick={()=>{page()}}><i  className="fa-solid fa-xmark absolute top-2 right-1 text-white font-bold cursor-pointer z-50"></i></div>
            <div className='w-fit' onClick={()=>{movenext(cureent)}}><IoIosArrowForward className='text-4xl text-white absolute top-[45%] right-2 cursor-pointer' /></div>
            <div className='w-fit' onClick={()=>{moveprev(cureent)}}><IoIosArrowBack className='text-4xl text-white absolute top-[45%] cursor-pointer'/></div>
          </div>
           
           
          <div className='hidden md:flex justify-between my-4 w-100 '>
                <img src={image1} onClick={()=>{catchimage(null,0)}} className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image2} onClick={()=>{catchimage(null,1)}} className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image3} onClick={()=>{catchimage(null,2)}} className='w-20 rounded-lg cursor-pointer' alt="" />
                <img src={image4} onClick={()=>{catchimage(null,3)}} className='w-20 rounded-lg cursor-pointer' alt="" />
          </div>
        </div>:null}

          {icons && (
  <div className='absolute top-15'>
    {card.map((c, index) => (
      <div 
        key={index} 
        className=' text-white bg-black left-45 my-2 md:left-70 relative bottom-full lg:left-120 right-70 flex shadow-lg w-30 items-center justify-center'
      >
        <div className='flex flex-col justify-center items-center'>
          <h2 className='mx-2'>items: {c.cc}</h2>
          <h4>Price: {c.cc * c.price}</h4>
        </div>
        <img src={c.image} className='w-10 h-10 rounded-xl' alt="" />
      </div>
    ))}
  </div>
)}
          {/* </div>(card.map((c)=>
            <div className='relative  bottom-full left-120 right-70 flex shadow-lg w-30 items-center justify-center '>
             
              <div className='flex flex-col justify-center items-center '>
                  <h2 className='mx-2'>items:{c.cc}</h2>
                  <h4>Prise:{c.cc *c.price}</h4>
              </div>
                 <img src={c.image} className='w-10 h-10 rounded-xl' alt="" />
            
                
              
              

            
            </div> */}
{/*        
          {card.map((c)=>
            <div key={c.id} className='shadow-2xl'>
              
              <img src={c.image} className='w-100 mx-2' alt="" />
              <h2 className='mx-2 font-bold'>price:{c.price*c.cc}</h2>
              <h3 className='mx-2'>items:{c.cc}</h3>

            
            </div>
          )}
         */}
       
        
   
   </>
  )
}




























