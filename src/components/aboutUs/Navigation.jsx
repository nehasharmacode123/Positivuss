import React from 'react'

const Navigation = () => {
    return (
        <div className='my-[2.5vw] w-full h-1/2 items-center md:h-1/3 text-white flex flex-col  md:flex-row '>
            <div className=' text-[3vw]  md:text-[1.2vw] md:h-full w-full  md:w-[40%] flex flex-col md:items-start items-center text-center md:py-0 py-[2vw]  md:justify-between'>
                <div className="flex justify-center md:justify-start">
                    <h4 className='bg-[#B9FF66] text-black font-semibold inline py-1 px-3 rounded-[10px]'>Contact us:</h4>
                </div>
                <p className='mt-2 md:mt-0'>Email: info@positivus.com</p>
                <p>Phone: 555-567-8901</p>
                <p>Address: 1234 Main St <br />Moonstone City, Stardust State 12345
                </p>
            </div>
            <div className='flex flex-col  md:flex-row justify-center items-center gap-2 md:gap-5 h-[50%] md:h-full w-full md:w-[60%] bg-[#292A32] rounded-[2.2vw] xl:rounded-[25px]'>
                <input className='border-1 w-[90%] md:w-2/5 text-[2vw] md:text-[1.5vw] p-[2vw] md:p-[1vw] rounded-[1.3vw] md:rounded-[10px]' type="email" name="Email" placeholder='Email' id="" />
                <button className='bg-[#B9FF66] text-black active:scale-95 w-[90%] md:w-2/5  text-[2.5vw] md:p-[1vw] md:text-[1.5vw] p-[2vw] rounded-[1.3vw] md:rounded-[10px]  '>Subscribe to News</button>
            </div>
        </div>
    )
}

export default Navigation
