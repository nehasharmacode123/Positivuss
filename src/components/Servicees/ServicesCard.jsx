import { FaCircleArrowUp } from "react-icons/fa6";
const ServicesCard = (props) => {
    return (
        <div style={{ background: `${props.dets.cardbg}` }} className=' h-[30vw] sm:h-[25vw] xl:h-[20vw] w-full sm:w-[41vw] rounded-[20px] lg:rounded-[50px] border-b-4 sm:border-b-8 md:mb-15 border-1 justify-evenly shadow-black  flex items-center'>
            <div className=' h-2/3 w-1/3  flex flex-col justify-between'>
                <div className='text-[2.3vw] md:text-[1.5vw] xl:text-4xl font-semibold'>
                    <h3 style={{ background: `${props.dets.textbg}` }} className=' inline px-4 rounded-2xl whitespace-nowrap'>{props.dets.text1}</h3> <br />
                    <h3 style={{ background: `${props.dets.textbg}` }} className=' inline px-4 rounded-xl'>{props.dets.text2}</h3>
                </div>
                <div className='flex items-center gap-3  md:gap-4 '>
                    <span style={{ color: `${props.dets.textColor}` }} className='text-[2.5vw] md:text-[2.5vw] xl:text-5xl  rotate-45'><FaCircleArrowUp /> </span>
                    <p style={{ color: `${props.dets.textColor}` }} className=' text-[2vw] md:text-[1.5vw] xl:text-4xl whitespace-nowrap'>Learn more</p>
                </div>
            </div>
            <div className='h-2/3 w-1/3'>
                <img className='h-full w-full object-contain object-center'  src={props.dets.imgurl} alt="" />
            </div>

        </div>
    )
}

export default ServicesCard
