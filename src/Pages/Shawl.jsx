import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const Shawal = () => {
  return (
    <div>
    <Navbar1/>
     <Navbar/>
       <div className='bg-slate-950 h-20 w-full'>
        <h1 className='text-white text-center pt-7 text-[27px]'> <span className=''>Home /</span><span className='font-bold '> Shawl</span> </h1>
       </div>

      <div className='mt-4 mx-20 flex gap-6'>
        <div className='items-center'>
          <img src="sh1.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'>Acrylic Wool Shawl <br /> (Off-White)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px] '>ADD TO CART</p>
        </div>
   
        <div className='items-center'>
          <img src="sh2.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'>Acrylic Wool Shawl <br />(Blue) </h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3  py-2 mx-16 text-[12px]'>ADD TO CART</p>
        </div>

        <div className='items-center'>
          <img src="sh3.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'>Acrylic Wool Shawl <br />(Beige) </h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px]'>ADD TO CART</p>
        </div>
 
        <div className='items-center'>
          <img src="sh4.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[17px] font-serif'>Acrylic Wool Shawl <br />  (Chocolate Brown)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
     </div>





      <div className='flex gap-6 ml-[80px] mt-4 '>
        <div className='items-center'>
          <img src="sh5.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[18px] font-serif'>Acrylic Wool Shawl <br />(Brown) </h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3 py-2 mx-16 text-[12px]'>ADD TO CART</p>
        </div>
 
        <div className='items-center'>
          <img src="sh6.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[17px] font-serif'>Acrylic Wool Shawl <br />  (Black)</h1>
          <p className='text-center'><del className='text-gray-500'>RS 3,000</del> Rs2,250 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
      </div>




      <Footer/>
     
    </div>
  )
}

export default Shawal
