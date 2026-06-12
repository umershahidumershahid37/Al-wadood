import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './Pages/Home'
import Janamaz from './Pages/Janamaz'
import Fragnance from './Pages/Fragnance.jsx'
import Shawl from './Pages/Shawl'
import Koofi from './Pages/Koofi'
import DigitalTasbih from './Pages/DigitalTasbih.jsx'
import About from './Pages/About Us.jsx'
import Contact from './Pages/Contact Us'

const App = () => {
  return (
    <div> 
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Janamaz' element={<Janamaz />} />
        <Route path='/Fragnance' element={< Fragnance/>} />
        <Route path='/Shawl' element={<Shawl />} />
        <Route path='/Koofi' element={<Koofi />} />
        <Route path='/DigitalTasbih' element={<DigitalTasbih />} />
        <Route path='/About Us' element={<About Us />} />
        <Route path='/Contact Us' element={<Contact Us/>} />
        
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
