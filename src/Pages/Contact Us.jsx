import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { MdAddHome } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const Contact  = () => {
  return (
    <>
      <Navbar1/>
      <Navbar/>
      <div>      
        <div className='flex'>
          <div className='pl-24'>
            <h1 className='font-bold text-[30px] pt-5'>Keep in touch</h1>
            <div className='flex pt-10'>
             <MdAddHome className='text-[40px]'/>
             <h1 className='leading-10'><span className='text-[30px] font-bold text-gray-600 pl-2'>Address:</span><span className='font-bold text-gray-600'>Visit us at our offices : Plot number 72, 3, near <br /> qurtuba markit, Bahadurabad Bahadur Yar Jang CHS, Karachi,<br /> Karachi  City, Sindh 74800</span></h1>
            </div>
        

            <div className='flex pl- pt-6 pb-12'>
              <FaPhoneAlt  className='text-[40px]'/>
              <h1><span className='text-gray-600 font-bold text-[30px] pl-2'>Phone:</span> <span className='text-gray-600 font-bold text-[18 px]'>03294689180</span></h1>
            </div>
          </div>

      
          <div className='item-center'> 
            <div className='flex  gap-4'>
              <div className='pt-12 pl-24'>
               <h1 className='font-bold text-black '> My Name</h1>
               <input type="text" placeholder='' className='p-2 boder outline-none border border-gray-500 w-44'/>
               <h1 className=' text-gray-400'>First</h1>
              </div>

              <div className='pt-12 '>
                <h1 className=' font-bold'> Father Name</h1>
               <input type="text" placeholder='' className='p-2 boder outline-none border border-gray-500 w-44'/>
               <h1 className='text-gray-400 f'>LAST</h1> 
              </div>
            </div>
          
            <div className='pl-24 pt-5'>
             <h1 className='font-bold'>Email</h1>
             <input type="text" placeholder='' className='p-2 boder outline-none border border-gray-500 w-96'/>
            </div>
            

            <div className='pl-24 pt-5'>
             <h1 className='font-bold'>Phone Number</h1>
             <input type="text" placeholder='' className='p-2 boder outline-none border border-gray-500 w-96 '/>
            </div>


            <div className='pl-24 pt-5 pb-12'>
             <h1 className='font-bold'>Comment or Message</h1>
             <input type="text" placeholder=''className='p-2 border outline-none border border-gray-500 w-96 h-32 ' />
            </div>

            <div className='pl-24  pb-12'>
             <button className='bg-blue-700 text-white px-4 py-3 rounded-sm'>Submit</button>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Contact


