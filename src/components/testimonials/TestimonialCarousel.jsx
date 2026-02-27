import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const TestimonialCarousel = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
   
   
  };

  
  const card = [1,2,3,4,5]


  return (

    <div className=' slider-container  bg-[#191A23] px-[8vw] md:px-[3.5vw] xl:px-[2vw] pt-[2vw] rounded-[2vw] '>
      <Slider {...settings}>
        {card.map(()=>{

          return <div className=' h-[35vw] rounded-[2vw] p-[2vw]  '>
          <div className="h-2/3 border-1 border-[#B9FF66] rounded-[2vw] p-[2vw] text-white text-[1.3vw]">
            <p>"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."</p>
          </div>
          <div className="h-1/3  text-[1.5vw] px-[3vw] py-[1vw]">
            <h4 className="font-semibold text-[#B9FF66]">John Smith
            </h4>
            <p className="text-white">Marketing Director at XYZ Corp</p>
          </div>
        </div>
        })}

      </Slider>




    </div>
  )
}

export default TestimonialCarousel
