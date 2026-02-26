import React from 'react'
import form from '../../img/form.png'
const ContactForm = () => {
    return (
        <div className='w-full bg-[#F3F3F3] h-[40vw]  flex rounded-[50px] overflow-hidden'>
            <div className='h-full w-3/4 py-[3.5vw] pl-[7vw]'>
                <form action="" className='h-full w-full  '>
                    <div className='text-4xl '>
                        <label className='px-[20px]'>
                            <input className='scale-[2.4] accent-[#B9FF66]' type="radio" name="radio" id="" />
                            <span className='px-[20px]'>Say hi</span>
                        </label>
                        <label >
                            <input className='scale-[2.4] accent-[#B9FF66]' type="radio" name="radio" id="" />
                            <span className='px-[20px]'>Get a Quote</span>
                        </label>
                    </div>
                    <div className='w-2/3 flex flex-col gap-10 py-[2vw]'>
                        <div>
                            <label>
                                <p className='text-[1vw]'>Name</p>
                                <input className='px-[2vw] py-4 w-full rounded-3xl border-1 text-[1.5vw]' type="text" placeholder='Name' name="name" id="" />

                            </label>
                        </div>

                        <div>
                            <label>
                                <p className='text-[1vw]'>Email*</p>
                                <input className='px-[2vw] py-4 w-full rounded-3xl border-1 text-[1.5vw]' type="email" placeholder='Email' name="name" id="" />

                            </label>
                        </div>
                        <div>
                            <label >
                                <p className='text-[1vw]'>Message*</p>
                                <textarea className='border-1 px-[2vw] py-4 rounded-3xl text-[1.5vw] w-full h-[10vw] resize-none' placeholder='Message' name="Message" id=""></textarea>
                            </label>
                        </div>
                    </div>
                    <div className='h-[3.5vw] w-2/3 text-[1.1vw] active:scale-95 text-white rounded-3xl bg-[#191A23] flex justify-center items-center bg-[]'>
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
