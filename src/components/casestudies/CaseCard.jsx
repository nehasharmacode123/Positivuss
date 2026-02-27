import { IoMdArrowRoundUp } from "react-icons/io";
const CaseCard = () => {
    return (
        <div className="bg-[#191A23] md:overflow-hidden overflow-scroll w-full h-[40vw] md:h-[30vw] rounded-[2vw] p-[4vw] flex ">
            <div className='h-full w-full md:w-1/3 shrink-0  flex flex-col justify-between text-[3vw] md:text-[1.5vw] border-r-2 border-white px-[2.5vw]'>
                <p className='text-white'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                <div className='flex items-center gap-3 text-[#B9FF66]' ><p>Learn more</p> <span className='text-[2.5vw] rotate-45 '> <IoMdArrowRoundUp /></span></div>
            </div>

            <div className='h-full w-full md:w-1/3 shrink-0  flex flex-col justify-between text-[3vw] md:text-[1.5vw] border-r-2 border-white px-9 md:px-[2.5vw]'>
                <p className='text-white'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                <div className='flex items-center gap-3 text-[#B9FF66]' ><p>Learn more</p> <span className='text-[2.5vw] rotate-45 '> <IoMdArrowRoundUp /></span></div>
            </div>

            <div className='h-full w-full md:w-1/3 shrink-0  flex flex-col justify-between text-[3vw] md:text-[1.5vw] border-white px-9 md:px-[2.5vw]'>
                <p className='text-white'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                <div className='flex items-center gap-3 text-[#B9FF66]' ><p>Learn more</p> <span className='text-[2.5vw] rotate-45 '> <IoMdArrowRoundUp /></span></div>
            </div>
            


            
        </div>
    )
}

export default CaseCard
