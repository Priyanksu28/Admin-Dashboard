//components/SideBar.jsx

import React from 'react'
import { BsCart3, BsGrid1X2Fill, BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill, 
  BsListCheck, BsMenuButtonWideFill, BsFillGearFill } from 'react-icons/bs'

const SideBar = ({openSideBarToggle, OpenSidebar}) => {
  return (
    <aside id="sidebar" className={openSideBarToggle ? "sidebar-responsive" : ""}>
        <div className='sidebar-title'>
            <div className='sidebar-brand'>
                Admin Dashboard
            </div>
            <span className='icon close_icon' onClick={OpenSidebar}>
                X
            </span>
        </div>

        <ul className='sidebar-list'>
            <li className='sidebar-list-item'>
                <a href="">
                    <BsGrid1X2Fill className='icon' /> Dashboard
                </a>
            </li>
        </ul>
    </aside>
  )
}

export default SideBar
