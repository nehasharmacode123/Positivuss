import frame19 from '../../img/frame19.png'
const ServicesBottom = () => {
  return (
     <div className=" h-[50vw] md:h-[30vw]  xl:h-[20vw] w-full bg-[#F3F3F3] mt-[5vw] xl:mt-25 rounded-[4vw] md:rounded-4xl md:rounded-[50px] flex justify-between  items-center px-[3vw]">
      <div className="  md:w-1/3  h-2/3 flex flex-col justify-between">
        <h3 className='text-[4.5vw] md:text-[2vw] xl:text-[1.4vw] font-semibold'>Let’s make things happen</h3>
        <p className=' text-[3vw] md:text-[1.3vw] xl:text-[1.2vw] '>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
        <div className='xl:text-[1.4vw] md:text-[1.5vw] text-[2.5vw] w-[39vw] md:w-[19vw] h-[8vw] md:h-13 xl:h-20 xl:w-[18vw] flex justify-center items-center bg-[#191A23] text-white rounded-[2vw] md:rounded-2xl whitespace-nowrap'>Get your free proposal</div>
      </div>
      <div className=" h-[120%] hidden md:flex justify-end ">
        <img className='h-full object-contain ' src={frame19} alt="" />
      </div>
    </div>
  )
}

export default ServicesBottom
