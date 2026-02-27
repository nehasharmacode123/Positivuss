import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef, useState } from 'react'
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { ImCross } from "react-icons/im";
const MenuNav = () => {
    const menuref = useRef()
    const [menu, setmenu] = useState('close')
    const [cross, setcross] = useState('none')
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
            console.log('hello')
        }
    };
    useGSAP(() => {
        {
            if (menu == 'open') {
                gsap.to(menuref.current, {
                    height: '100%',
                    duration: 1,


                })
                setcross('block')
            }

            else {

                gsap.to(menuref.current, {
                    height: '0%',
                    duration: 1,
                    ease: 'out'
                })
                setcross('none')

            }
        }
    }, [menu])

    return (
        <div className='lg:hidden'>
            <div onClick={() => {
                setmenu('open')
            }} className='fixed top-0 right-0 z-11 py-[2vw]  px-[4vw]  sm:text-[5vw] '>
                <HiOutlineMenuAlt3 />
            </div>
            <div ref={menuref} className='h-0 w-[100vw] overflow-hidden fixed top-0  left-0 bg-zinc-800 z-20 '>
                <div onClick={() => {
                    setmenu('close')
                }} style={{ display: cross }} className='fixed text-white top-0 right-0 z-11 py-[2vw]  px-[4vw]  sm:text-[5vw] '>
                    <ImCross />
                </div>

                <div className='text-white h-full flex flex-col justify-center items-center text-[8vw] capitalize gap-3 '>
                    <div className='active:scale-95 active:text-[#B9FF66]' onClick={() => { scrollToSection('about'), setmenu('close') }}>about us </div>
                    <div className='active:scale-95 active:text-[#B9FF66] ' onClick={() => { scrollToSection('services'), setmenu('close') }}>services </div>
                    <div className='active:scale-95 active:text-[#B9FF66]' onClick={() => { scrollToSection('usecase'), setmenu('close') }}>us case </div>
                    <div className='active:scale-95 active:text-[#B9FF66]' onClick={() => { scrollToSection('contact'), setmenu('close') }}>pricing </div>
                    <div className='active:scale-95 active:text-[#B9FF66]' onClick={() => { scrollToSection('contact'), setmenu('close') }}>blog   </div>
                    <div className='border-1 font-semibold px-[30px] py-[10px] active:scale-95 text-[4vw] text-black bg-[#B9FF66] rounded-[10px] mt-[4vw]' onClick={() => { scrollToSection('contact'), setmenu('close') }}>Request a quote </div>
                </div>
            </div>
        </div>
    )
}

export default MenuNav
