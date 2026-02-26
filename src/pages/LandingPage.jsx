import React from 'react'
import Herotext from '../components/landingPage/Herotext'
import RightImg from '../components/landingPage/RightImg'



const LandingPage = () => {
  return (
    <div id='home' className=' xl:h-full w-full  py-[3vw] '>
     
      <div className='h-[80%] xl:h-full w-full flex flex-wrap items-center pt-[10vw] xl:pt-0'>
        <Herotext/>
        <RightImg/>
      </div>
    </div>
  )
}

export default LandingPage
