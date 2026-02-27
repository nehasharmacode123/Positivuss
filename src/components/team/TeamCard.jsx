import React from 'react'

const TeamCard = (props) => {
    return (
        <div className=' shrink-0 xl:h-[30vw] w-[43vw] xl:w-[27vw] mb-10 rounded-[5vw]  lg:rounded-[50px] border-1 p-[3vw] xl:p-[2vw] border-b-4 md:border-b-8'>
            <div className='flex h-[9vw] md:h-[7vw] w-full gap-5 '>
                <div className='h-full shrink-0'>
                    <img className='h-full  object-contain' src={props.dets.img} alt="" />
                </div>
                <div className='h-full whitespace-nowrap text-[2vw] xl:text-[1.5vw] flex flex-col justify-end'>
                    <h4 className='font-semibold'>{props.dets.name}</h4>
                    <p >{props.dets.title}</p>
                </div>
            </div>

            <div className=' pt-5 md:pt-20'>
                <p className='text-[2vw] xl:text-3xl pt-5 md:pt-10 border-t-2'>{props.dets.description}</p>
            </div>
        </div>
    )
}

export default TeamCard
