import React from 'react'
import { FaSearch } from "react-icons/fa"
import { GrShop } from "react-icons/gr"

const Navbar1 = () => {
  return (
    <nav className="flex items-center justify-between">
      
      {/* Search Icon */}
      <div className="pt-2 pl-28 text-gray-400">
        <FaSearch />
      </div>

      {/* Logo */}
      <div className="w-[160px] pt-2 flex justify-center ml-14">
        <img src="lo.png" alt="Logo" />
      </div>

      {/* Login / Cart */}
      <div className="flex items-center mr-20 font-bold text-gray-400">
        <span className='mt-1'>LOGIN / CART RS 0</span>
        <GrShop className="ml-2 text-[30px] text-black" />
      </div>

    </nav>
  )
}

export default Navbar1
