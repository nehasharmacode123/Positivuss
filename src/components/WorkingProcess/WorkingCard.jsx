import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
const WorkingCard = (props) => {
    const [plus, setPlus] = useState('block')
    const [minus, setMinus] = useState('none')
    const [Color, setColor] = useState("#F3F3F3")
    const click = () => {
        if (plus == "block") {
            setPlus('none')
            setMinus('block')
            setColor("#B9FF66")
        }
        else {
            setPlus('block')
            setMinus('none')
            setColor("#F3F3F3")
        }
    }

    return (
        <div style={{ background: Color }} className='w-full rounded-[5vw] sm:rounded-[20px] md:rounded-[30px] xl:rounded-[50px] border-b-2 sm:border-b-4 mb-[2vw] sm:mb-[4vw] md:mb-10 transition-colors duration-300 ease-in-out '>
            <div className='h-[20vw] sm:h-[17vw] md:h-[10vw] xl:h-[13vw] w-full flex justify-between items-center px-[4vw]'>
                <div className='flex items-center gap-5'>
                    <p className='font-semibold text-[4vw] xl:text-8xl'>{props.dets.Srno}</p>
                    <p className='font-semibold text-[3vw] xl:text-5xl'>{props.dets.Name}</p>
                </div>
                <div className='h-full flex items-center' >
                    <div onClick={() => {
                        click()
                    }} className='h-[5vw] w-[5vw] cursor-pointer bg-[#F3F3F3] border-1 rounded-full flex justify-center items-center'>
                        <div className='text-[2vw] xl:text-5xl ' style={{ display: plus }} >
                            <FaPlus />
                        </div>
                        <div className='text-[2vw] xl:text-5xl ' style={{ display: minus }}

                        ><FaMinus /></div>
                    </div>
                </div>
            </div>
            <div style={{ display: minus }} className='px-[4vw] transition-all duration-75'>
                <p className='text-[3vw] md:text-3xl border-t-1 py-[3vw]'>During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.</p>
            </div>

        </div>
    )
}

export default WorkingCard
