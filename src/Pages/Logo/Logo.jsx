import React from 'react'
import logo from '../../assets/logo.png'

export default function Logo() {
  return (
    <div className='flex items-end'>
      <img src={logo} alt="" />
      <p className='text-3xl font-bold'>ProFast</p>
    </div>
  )
}
