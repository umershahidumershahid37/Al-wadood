import React from 'react'
import Navbar1 from '../component/Navbar1'
import Navbar from '../component/Navbar'
import Landing from '../component/Landing'
import Cards from '../component/Cards'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <>
       <div>
        <Navbar1/>
        <Navbar/>
        <Landing/>
        <Cards/>
        <Footer/>
       </div>
    </>
  )
}

export default Home
