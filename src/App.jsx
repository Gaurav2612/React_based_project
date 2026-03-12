import React from 'react'
import Navbar from './component/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './Pages/Home'
import About from './Pages/About'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <div className='container'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='About' element={<About/>}/>
            <Route path='Service' element = {<Service/>}/>
            <Route path = 'Contact' element = {<Contact/>}/>
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App