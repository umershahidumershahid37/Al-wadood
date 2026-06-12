import React from 'react'
import { FaCcVisa } from "react-icons/fa";
import { FaCcPaypal } from "react-icons/fa";
import { FaCcStripe } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";

  
const Footer = () => {
  return (
    <div>
      <div className='bg-gray-400 mt-3 h-28'>
        <div className='flex gap-2 text-[50px] justify-center pt-6'>
         <FaCcVisa />
         <FaCcPaypal />
         <FaCcStripe />
         <FaCcMastercard />
        </div>
  
        <div className='text-black text-center'>
          <h1>Copyright 2025 © Designed by Cybrius</h1>
        </div>
      </div>
    </div>
  )
}

export default Footer
