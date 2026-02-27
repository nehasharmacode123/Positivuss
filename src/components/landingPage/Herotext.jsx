import React from 'react'

const Herotext = () => {
    return (
        <div className='h-full xl:h-6/7 font-[font1] flex items-center w-full xl:w-1/2'>
            <div className='h-3/4  '>
                <h3 className=' xl:h-1/2 text-[9vw] sm:text-[6vw] md:text-[4.5vw] leading-[1] xl:text-[3.5vw] font-semibold'> Navigating the <br />digital landscape <br /> for success</h3>
                <p className=' md:text-2xl py-8 xl:py-0 xl:text-[1.37vw] justify-end '>Our digital marketing agency helps businesses  grow and succeed online through a range of services including SEO, PPC, social media marketing,<br /> and content creation.</p>
                <button className='my-10 active:scale-95 px-[5vw] md:px-15 py-[3vw] md:py-6 xl:py-8 md:text-2xl xl:text-4xl rounded-[3vw] md:rounded-3xl  bg-[#191A23] text-white '>Book a consultation</button>
            </div>
        </div>
    )
}

export default Herotext
