import React from 'react'
import cmp1 from '../../img/cmp1.png'
import cmp2 from '../../img/cmp2.png'
import cmp3 from '../../img/cmp3.png'
import cmp4 from '../../img/cmp4.png'
import cmp5 from '../../img/cmp5.png'
import cmp6 from '../../img/cmp6.png'
const CompanyLogo = () => {
  return (
    <div className='h-full w-full flex flex-wrap justify-evenly gap-10 xl:gap-0 xl:justify-between pb-[3vw]'>
        <img className='h-[7vw] xl:h-2/3  object-cover invert-50 ' src={cmp1} alt="btolen img" />
        <img className='h-[7vw] xl:h-2/3   object-contain invert-50 ' src={cmp2} alt="btolen img" />
        <img className='h-[7vw] xl:h-2/3  object-contain invert-50 ' src={cmp3} alt="btolen img" />
        <img className='h-[7vw] xl:h-2/3   object-contain invert-50 ' src={cmp4} alt="btolen img" />
        <img className='h-[7vw] xl:h-2/3   object-contain invert-50 ' src={cmp5} alt="btolen img" />
        <img className='h-[7vw] xl:h-2/3 object-contain invert-50 ' src={cmp6} alt="btolen img" />
      
    </div>
  )
}

export default CompanyLogo
