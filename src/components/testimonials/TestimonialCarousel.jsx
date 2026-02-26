import React from 'react'
import { PiStarFourFill } from "react-icons/pi";

const TestimonialCarousel = () => {
  return (
    <div className='h-[80vh] w-full bg-black rounded-[50px]  relative pt-[5vw] overflow-hidden'>

      <div className='flex gap-1 h-full absolute w-[]'>
        <div className='bg-white h-2/3 w-1/2 shrink-0'></div>
        <div className='bg-white h-2/3 w-1/2 shrink-0'></div>
        <div className='bg-white h-2/3 w-1/2 shrink-0'></div>
        <div className='bg-white h-2/3 w-1/2 shrink-0'></div>
      </div>

      <div className='absolute bottom-0 h-[5vh] w-full bg-gray-300 flex justify-center gap-30 items-center '>
        <div>
          left
        </div>
        <div className='flex gap-5 text-4xl'>
          <div><PiStarFourFill />
          </div>
          <div><PiStarFourFill />
          </div>
          <div><PiStarFourFill />
          </div>
          <div><PiStarFourFill />
          </div>
          <div><PiStarFourFill />
          </div>
        </div>
        <div>right</div>

      </div>

    </div>
  )
}

export default TestimonialCarousel
