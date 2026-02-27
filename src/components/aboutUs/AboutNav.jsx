import React from 'react'
import logo from '../../img/Vector.png'
import { CiLinkedin } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
const AboutNav = () => {
    return (
        <div className='w-full flex items-center'>
            <div className="backdrop-hue-rotate-30 text-white h-[2vw] xl:h-[3.5vw]  w-full flex items-center justify-between font-[font1] ">
                <div className='flex  w-1/4 gap-4 items-center h-full '>
                    <img className=' h-full   xl:h-1/2 object-cover invert-100' src={logo} alt="broken img" />
                    <h1 className='md:text-[2.2vw] xl:text-[2vw] font-semibold  '>Positivus</h1>
                </div>
                <div className='flex cursor-pointer capitalize justify-center items-centert text-[1.7vw]  xl:text-[1.8vw] gap-2 md:gap-10 whitespace-nowrap'>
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
