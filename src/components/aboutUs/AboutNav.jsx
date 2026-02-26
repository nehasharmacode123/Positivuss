import React from 'react'
import logo from '../../img/Vector.png'
import { CiLinkedin } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
const AboutNav = () => {
    return (
        <div className='w-full flex items-center'>
            <div className="backdrop-hue-rotate-30 text-white h-[4.5vw]  w-full flex items-center justify-between font-[font1] ">
                <div className='flex w-1/4 gap-4 items-center h-full '>
                    <img className=' h-full   xl:h-1/2 object-cover invert-100' src={logo} alt="broken img" />
                    <h1 className='text-[3.3vw] xl:text-[2.5vw] font-semibold  '>Positivus</h1>
                </div>
                <div className='xl:flex cursor-pointer capitalize h-full justify-center items-center hidden text-4xl gap-15 whitespace-nowrap'>
                    <div>about us </div>
                    <div>Services</div>
                    <div>Use Cases </div>
                    <div>pricing </div>
                    <div>Blog </div>
                </div>
            </div>
            <div className='w-1/4  flex justify-end text-[2vw] gap-5 text-white'>
                <CiLinkedin />
                <FaFacebook />
                <FaTwitter />
            </div>
        </div>
    )
}

export default AboutNav
