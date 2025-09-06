//App.jsx

import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import SideBar from './components/SideBar'
import Home from './components/Home'

const App = () => {

  const [openSideBarToggle, setOpenSideBarToggle] = useState(false)

  const OpenSidebar = () => {
    setOpenSideBarToggle(!openSideBarToggle)
  }
  return (
    <div className='grid-container'>
      <Header OpenSidebar={OpenSidebar}/>
      <SideBar openSideBarToggle={openSideBarToggle} OpenSidebar={OpenSidebar}/>
      <Home />
    </div>
  )
}

export default App
