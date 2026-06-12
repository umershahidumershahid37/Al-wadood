import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
const About = () => {
  return (
    <div>
     <Navbar1/>
     <Navbar/>
     <div>
      <div className='pl-20'>
       <h1 className='text-gray-500 font-bold text-[20px]  pt-5'>Al Wadood Fabric</h1>
       <h1 className='text-gray-500 font-bold text-[25px] pt-1'>About Us</h1>
       <h1 className='text-gray-500 text-[19px]'>At Al Wadood Fabric, we take pride in offering high-quality Islamic accessories and fabrics tailored to meet your needs. Our collection  <br />
       embodies elegance, tradition, and spirituality, bringing you the finest selection of Koofi Janamaz and other Islamic accessories.</h1>
       <h1 className='font-bold pt-4'>Discover Our Products: Koofi Janamaz Islamic Accessories Gent Fabric</h1>
      </div>
      <div className=' pl-20 pt-2'>
        <ul className='text-[20px] text-gray-400  '>
          <li className='pt-3'>Quality Assurance: We source our materials from trusted suppliers, ensuring that each product meets our rigorous standards of <br /> quality and authenticity.</li>
          <li className='pt-3'>Exceptional Service: Our dedicated team is committed to providing you with personalized assistance and a seamless shopping experience.</li>
          <li className='pt-3'>Fast Shipping: With our efficient shipping methods, you can expect prompt delivery of your orders, wherever you are in the world.</li>
          <li className='pt-3'>Customer Satisfaction: Your satisfaction is our top priority. We strive to exceed your expectations with every purchase, offering hassle-free returns and exchanges.</li>
        </ul>
      </div>
     </div>
     <Footer/>
    </div>
  )
}

export default About