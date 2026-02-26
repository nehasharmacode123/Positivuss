import React from 'react'
import { FaArrowUp } from "react-icons/fa6";

const CaseCard = () => {
    return (
        <div className="h-[28vw] xl:h-[20vw] w-full bg-[#191A23] mt-25 rounded-[50px] flex justify-between  items-center px-[3vw]">
            <div className='h-2/3 w-1/4 flex flex-col justify-between '>
                <p className='text-white text-[1.5vw] xl:text-[1.1vw]'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                <div className='flex text-[#B9FF66] items-center gap-4'>
                   
                    <p className='text-[2vw] xl:text-3xl'>
                        Learn more
                    </p>
                     <span className='text-[2vw] xl:text-5xl rotate-45'>
                        <FaArrowUp />
                    </span>
                    

                </div>
            </div>

            <div className='h-2/3 w-2/5 flex flex-col justify-between border-x-2 border-white px-10 xl:px-35'>
                <p className='text-white text-[1.5vw] xl:text-[1.1vw]'>For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.</p>
                <div className='flex text-[#B9FF66] items-center gap-4'>
                   
                    <p className=' text-[2vw] xl:text-3xl'>
                        Learn more
                    </p>
                     <span className='text-[2vw] xl:text-5xl rotate-45'>
                        <FaArrowUp />
                    </span>
                    

                </div>
            </div>
            <div className='h-2/3 w-1/4 flex flex-col justify-between '>
                <p className='text-white text-[1.5vw] xl:text-[1.1vw]'>For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.</p>
                <div className='flex text-[#B9FF66] items-center gap-4'>
                   
                    <p className='text-[2vw] xl:text-3xl'>
                        Learn more
                    </p>
                     <span className='text-[2vw] xl:text-5xl rotate-45'>
                        <FaArrowUp />
                    </span>
                    

                </div>
            </div>

        </div>
    )
}

export default CaseCard
