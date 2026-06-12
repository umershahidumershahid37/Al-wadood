import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const Fragnance = () => {
  return (
    <div>
     <Navbar1/>
     <Navbar/>
     <div className='bg-slate-950 h-20 w-full'>
        <h1 className='text-white text-center pt-7 text-[27px]'> <span className=''>Home </span><span className='font-bold'>/ Fragnance</span> </h1>
      </div>


      <div className='mt-4 ml-20 flex gap-6'>
        <div className='items-center'>
          <img src="fg1.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>White Oud</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050 </del> RS2,288</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
  
        <div className='items-center'>
          <img src="fg2.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Wijdan </h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050 </del> RS2,288</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>

        <div className='items-center'>
          <img src="fg3.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Rahat e Jan</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050 </del>  RS2,288 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
 
        <div className='items-center'>
          <img src="fg4.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Royan Babe</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050</del>RS2,288</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
      </div>




      <div className='mt-4 ml-20 flex gap-6'>
        <div className='items-center'>
          <img src="fg5.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Raghib</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050 </del>  RS2,288</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
  
        <div className='items-center'>
          <img src="fg6.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Pink Shine</h1>
          <p className='text-center'><del className='text-gray-500' >RS3,050</del>  RS2,288</p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>

        <div className='items-center'>
          <img src="fg7.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'>Ehsaas</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050</del>  RS2,288 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
 
        <div className='items-center'>
          <img src="fg8.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className='text-center  text-[15px] font-serif'> Lefelle</h1>
          <p className='text-center'><del className='text-gray-500'>RS3,050</del>  RS2,288 </p>
          <p className='text-center bg-black text-white px-3 mx-16 py-2 text-[12px]'>ADD TO CART</p>
        </div>
      </div>


      <div  className='mt-4 mx-20'  >
         <div className='items-center'>
          <img src="fg8.png" alt=""className='h-[270px] w-[250px]'/>
          <h1 className=' ml-[80px] text-[15px] font-serif text-black'> Love Drop For Her</h1>
          <p className='ml-[80px] '><del className='text-gray-500'>RS3,050</del>  RS2,288 </p>
          <p className='ml-[60px] mr-[1100px] bg-black text-white px-6 py-2 text-center   center text-[12px]'>ADD TO CART</p>
        </div>
      </div>




    <Footer/>
    </div>
  )
}

export default Fragnance
