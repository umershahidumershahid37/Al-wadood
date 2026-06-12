import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className="flex justify-center bg-black h-[45px] mt-3">
      <ul className="flex items-center gap-7 font-bold text-[17px] text-gray-300 ">
       <Link to='/'> <li className='hover:underline hover: text-white'>Home</li></Link>
       <Link to='/Janamaz'> <li className='hover:underline hover: text-white'>Janamaz</li></Link>
       <Link to='/Fragnance'><li className='hover:underline hover: text-white'>Fragnanace</li></Link>
       <Link to='/Shawl'><li className='hover:underline hover: text-white'>Shawl</li></Link>
       <Link to='/Koofi'> <li className='hover:underline hover: text-white'>Koofi</li></Link>
       <Link to='/DigitalTasbih'><li className='hover:underline hover: text-white'>Digital Tasbih</li></Link>
       <Link to='/About Us'> <li className='hover:underline hover: text-white'>About Us</li></Link>
       <Link to='/Contact Us'><li className='hover:underline hover: text-white'>Contact Us</li></Link>
      </ul>
    </nav>
  )
}

export default Navbar
