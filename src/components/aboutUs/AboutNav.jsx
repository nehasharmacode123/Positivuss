import React from 'react'
import logo from '../../img/Vector.png'
import { CiLinkedin } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
const AboutNav = () => {
    return (
        <div className='w-full h-2/5  md:flex-row flex flex-col items-center'>
            <div className="backdrop-hue-rotate-30 text-white h-full md:h-[2vw] xl:h-[3.5vw]  w-full flex flex-col md:flex-row items-center justify-evenly md:justify-between font-[font1] ">
                <div className='flex md:w-1/4 gap-1 sm:gap-4 items-center h-[13%] md:h-full '>
                    <img className=' h-[5vw] md:h-full   xl:h-1/2 object-cover invert-100' src={logo} alt="broken img" />
                    <h1 className='text-[4vw] md:text-[2.2vw] xl:text-[2vw] font-semibold  '>Positivus</h1>
                </div>
                <div className='flex text-center flex-col md:flex-row cursor-pointer capitalize justify-center items-centert text-[3.7vw] md:text-[1.7vw]  xl:text-[1.8vw] md:gap-2 md:gap-10 whitespace-nowrap'>
                    <div>about us </div>
                    <div>Services</div>
                    <div>Use Cases </div>
                    <div>pricing </div>
                    <div>Blog </div>
                </div>
            </div>
            <div className='w-full md:w-1/4  flex justify-center md:justify-end text-[3.3vw] md:text-[2vw] gap-5 text-white'>
                <CiLinkedin />
                <FaFacebook />
                <FaTwitter />
            </div>
            <div className="h-[120vw] bg-[#191A23] absolute top-0 w-screen -z-1 md:hidden" ></div>
        </div>
    )
}

export default AboutNav
