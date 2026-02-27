
import { Link } from 'react-router-dom'
import logo from '../../img/Vector.png'
import { useState } from 'react'
const NavForBigScreen = () => {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="z-10 pb-5  bg-white left-0  px-[5vw] xl:px-[7vw] pt-[3vw] xl:pt-[2vw] h-[11vw] md:h-[7vw]  w-full flex items-center justify-between font-[font1] fixed top-0">
      <div onClick={() => { scrollToSection('home') }} className='flex w-1/4 gap-1 sm:gap-4 items-center h-3 sm:h-full '>
        <img className='h-full xl:h-1/2 object-cover cursor-pointer' src={logo} alt="broken img" />
        <h1 className='sm:text-[3.3vw] xl:text-[2.5vw] font-semibold  cursor-pointer'>Positivus</h1>
      </div>
      <div className='lg:flex hidden capitalize h-full justify-center items-center  text-[1.4vw] gap-8 whitespace-nowrap'>
        <div onClick={() => { scrollToSection('about') }} className='cursor-pointer active:scale-95'> About us </div>
        <div onClick={() => { scrollToSection('services') }} className='cursor-pointer active:scale-95'>Services</div>
        {/* <Link to={'/Services'}>Services</Link> */}
        <div onClick={() => { scrollToSection('usecase') }} className='cursor-pointer active:scale-95'>Use Cases </div>
        <div onClick={() => { scrollToSection('contact') }} className='cursor-pointer active:scale-95'>pricing </div>
        <div onClick={() => { scrollToSection('contact') }} className='cursor-pointer active:scale-95'>Blog </div>
        <div onClick={() => { scrollToSection('contact') }} className='active:scale-95 cursor-pointer py-[1.4vw]  border-1 h-full flex justify-center items-center px-10 xl:py-2 rounded-[1vw] xl:rounded-2xl'>Request a Quote </div>
      </div>
    </div>
  )
}

export default NavForBigScreen

