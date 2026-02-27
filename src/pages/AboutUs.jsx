import React from 'react'

import AboutNav from '../components/aboutUs/AboutNav'
import Navigation from '../components/aboutUs/Navigation'
import AboutBottom from '../components/aboutUs/AboutBottom'

const AboutUs = () => {
    return (
        <div id='about' className='relative w-full  h-[120vw] md:h-[35vw] bg-[#191A23] rounded-t-[4vw] xl:rounded-t-[40px] mt-[7vw] md:px-[5vw] py-[3vw]'>
            <AboutNav />
            <Navigation/>
            <AboutBottom/>
        </div>
    )
}

export default AboutUs
