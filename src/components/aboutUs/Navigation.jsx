import React from 'react'

const Navigation = () => {
    return (
        <div className='my-[2.5vw] w-full h-1/2 text-white flex '>
            <div className='text-[1.2vw] h-full w-[40%] flex flex-col justify-between'>
                <div><h4 className='bg-[#B9FF66] text-black font-semibold inline py-1 px-3 rounded-[10px]'>Contact us:</h4></div>
                <p>Email: info@positivus.com</p>
                <p>Phone: 555-567-8901</p>
                <p>Address: 1234 Main St <br />Moonstone City, Stardust State 12345
                </p>
            </div>
            <div className='flex justify-center items-center gap-5 h-full w-[60%] bg-[#292A32] rounded-[2.2vw] xl:rounded-[25px]'>
                <input className='border-1 w-2/5 text-[1.5vw] p-[1vw] rounded-[10px]' type="email" name="Email"  placeholder='Email' id="" />
                <button className='bg-[#B9FF66] text-black active:scale-95 w-2/5 text-[1.5vw] p-[1vw] rounded-[10px]  '>Subscribe to News</button>
            </div>
        </div>
    )
}

export default Navigation
