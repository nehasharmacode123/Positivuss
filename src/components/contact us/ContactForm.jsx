import React from 'react'
import form from '../../img/form.png'
const ContactForm = () => {
    return (
        <div className='w-full bg-[#F3F3F3] h-[75vw] sm:h-[55vw] md:h-[50vw]  flex rounded-[4vw] md:rounded-[50px] overflow-hidden'>
            <div className='h-full w-3/4 py-[3.5vw] pl-[7vw]'>
                <form action="" className='h-full w-full  '>
                    <div className='text-[2.2vw] xl:text-4xl flex '>
                        <label className='px-2 md:px-[20px] flex items-center'>
                            <input className=' scale-[0.5] sm:scale-[0.8]  md:scale-[2] xl:scale-[2.4] accent-[#B9FF66]' type="radio" name="radio" id="" />
                            <span className=' px-2 md:px-[20px]'>Say hi</span>
                        </label>
                        <label className="flex items-center" >
                            <input className='scale-[0.5] sm:scale-[0.8] md:scale-[2] xl:scale-[2.4] accent-[#B9FF66]' type="radio" name="radio" id="" />
                            <span className='px-2 md:px-[20px] '>Get a Quote</span>
                        </label>
                    </div>
                    <div className='w-2/3 flex flex-col gap-2 sm:gap-3 md:gap-5 xl:gap-10 py-[2vw]'>
                        <div>
                            <label>
                                <p className='text-[2vw] md:text-[1vw]'>Name</p>
                                <input className='px-[2vw] py-[1vw] sm:py-2 md:py-4 w-full mt-[0.5vw] rounded-[1.5vw] md:rounded-[1vw] xl:rounded-3xl border-1 text-[2.5vw] sm:text-[1.5vw]' type="text" placeholder='Name' name="name" id="" />

                            </label>
                        </div>

                        <div>
                            <label>
                                <p className='text-[2vw] md:text-[1vw]'>Email*</p>
                                <input className='px-[2vw] py-[1vw] sm:py-2 md:py-4 w-full mt-[0.5vw] rounded-[1.5vw] md:rounded-[1vw]  xl:rounded-3xl border-1 text-[2.5vw] sm:text-[1.5vw]' type="email" placeholder='Email' name="name" id="" />

                            </label>
                        </div>
                        <div>
                            <label >
                                <p className='text-[2vw] md:text-[1vw]'>Message*</p>
                                <textarea className='border-1 px-[2vw] py-[1vw] sm:py-2 md:py-4 mt-[0.5vw] rounded-[1.5vw] md:rounded-[1vw] xl:rounded-3xl text-[2.5vw] sm:text-[1.5vw] w-full h-[10vw] resize-none' placeholder='Message' name="Message" id=""></textarea>
                            </label>
                        </div>
                    </div>
                    <div className='h-[3.5vw] py-[2vw] md:py-[2.5vw] w-2/3 text-[1.8vw] xl:text-[1.1vw] active:scale-95 text-white rounded-[1vw] xl:rounded-3xl bg-[#191A23] flex justify-center items-center bg-[]'>
                        <button>Send Message</button>
                    </div>


                </form>

            </div>
            <div className='h-full w-1/4  flex justify-end items-center overflow-hidden '>
                <img className='h-full object-contain' src={form} alt="broken img" />
            </div>
        </div>
    )
}

export default ContactForm
