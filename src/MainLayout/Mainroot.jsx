import React from 'react'
import { Outlet } from 'react-router'
import Navber from '../Pages/Navigation/Navber'
import Fotter from '../Pages/Fotter/Fotter'

const Mainroot = () => {
  return (
    <div>
        <Navber></Navber>
      <Outlet></Outlet>
      <Fotter></Fotter>
      
    </div>
  )
}

export default Mainroot
