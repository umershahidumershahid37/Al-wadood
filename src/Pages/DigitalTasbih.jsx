import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const DigitalTasbih = () => {
  return (
    <div>
    <Navbar1/>
    <Navbar/>
    <div className='bg-slate-950 h-20 w-full'>
        <h1 className='text-white text-center pt-7 text-[27px]'> <span className=''>Home /</span><span className='font-bold '>  Digital Tasbih</span> </h1>
       </div>

      <div className='mt-4 ml-[80px] flex gap-6'>
        <div className='items-center'>
          <img src="ts1.webp" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'>Smart Tasbih Ring <br /> Zikr Lite Light Maroon </h1>
          <p className='text-center'><del className='text-gray-500'>RS 8,000</del> </p>
          <p className='text-center text-black'>Rs 6,000</p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px] '>SELECT OPTIONS</p>
        </div>
   
        <div className='items-center'>
          <img src="ts2.webp" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'> Smart Tasbih Ring<br />Zikr Lite Light White </h1>
          <p className='text-center'><del className='text-gray-500'>RS 8,000</del> </p>
          <p className='text-center text-black'>Rs 6,000</p>
          <p className='text-center bg-black text-white px-3  py-2 mx-16 text-[12px]'>SELECT OPTIONS</p>
        </div>

        <div className='items-center'>
          <img src="ts3.webp" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'> Smart Tasbih Ring<br /> Zikr Lite Light Black</h1>
          <p className='text-center'><del className='text-gray-500'>RS 8,000</del> </p>
          <p className='text-center text-black'>Rs 6,000</p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px]'>SELECT OPTIONS</p>
        </div>
 
        <div className='items-center'>
          <img src="ts4.webp" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[17px] font-serif'>Smart Tasbih Ring <br />Zikr Lite Light Purple</h1>
          <p className='text-center'><del className='text-gray-500'>RS 8,000</del>  </p>
          <p className='text-center text-black'>Rs 6,000</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>SELECT OPTIONS</p>
        </div>
     </div>
    <Footer/>

    </div>
  )
}

export default DigitalTasbih
