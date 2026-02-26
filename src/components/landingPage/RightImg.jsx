import React from 'react'
import rightimg from '../../img/Homeimg.png'

const RightImg = () => {
  return (
    <div className='h-[50vw] w-full xl:w-1/2'>
      <img className='h-full w-full object-contain ' src={rightimg} alt="broken img" />
    </div>
  )
}

export default RightImg
