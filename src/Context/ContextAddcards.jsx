import React, { createContext, useState } from 'react'
import image1 from '../assets/image-product-1-thumbnail.jpg'

export let AddCardsContext = createContext()

export default function ContextAddcards({ children }) {
    
  const [icons, seticons] = useState(false)
  const [dis, setdis] = useState()
  
    function finaly(){
        setdis(JSON.parse(localStorage.getItem('cart')))
    }
 function displaycards() {
       if(icons==false){
        seticons(true)
       }else{
         seticons(false)
       }
 }
  

  return (
    <AddCardsContext.Provider value={{ displaycards,icons}}>
      {children}
    </AddCardsContext.Provider>
  )
}