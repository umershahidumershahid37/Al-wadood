import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const Janamaz = () => {
  return (
    <>
      <Navbar1/>
      <Navbar/>
      <div className='bg-slate-950 h-20 w-full'>
        <h1 className='text-white text-center pt-7 text-[27px]'> <span className=''>Home /</span><span className='font-bold '> Prayer Mat</span><span className='font-bold'>/ Janamaz</span> </h1>
      </div>

      <div className='mt-4 mx-20 flex gap-6'>
        <div className='items-center'>
          <img src="ja1.png" alt=""className='h-[270px] w-[320px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz (Light  Brown)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px] '>ADD TO CART</p>
        </div>
  
        <div className='items-center'>
          <img src="ja2.png" alt=""className='h-[270px] w-[320px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz(Red) </h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3  py-2 mx-16 text-[12px]'>ADD TO CART</p>
        </div>

        <div className='items-center'>
          <img src="ja3.png" alt=""className='h-[270px] w-[320px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz(Light Blue) </h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px]'>ADD TO CART</p>
        </div>
 
        <div className='items-center'>
          <img src="ja4.png" alt=""className='h-[270px] w-[320px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz(Grey)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
      </div>



      <div className='mt-4 mx-20 flex gap-6'>
        <div className='items-center'>
          <img src="ja5.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz(Dark Blue)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>

        <div className='items-center '>
          <img src="ja6.png" alt="" className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[12px] font-serif'>Sukoon-e-Qalb Janamaz(Green)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 2,400</del> Rs1,800 </p>
          <p className='text-center bg-black text-white px-3  py-2  mx-16 text-[12px]'>ADD TO CART</p>
        </div>
      </div>

      <Footer/>
    </>
  )
}

export default Janamaz
