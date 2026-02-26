import React from 'react'
import ServicesHeading from '../components/Servicees/ServicesHeading'
import ServicesCard from '../components/Servicees/ServicesCard'
import card1 from '../img/card1.png'
import card2 from '../img/card2.png'
import card3 from '../img/card3.png'
import card4 from '../img/card4.png'
import card5 from '../img/card5.png'
import card6 from '../img/card6.png'
import ServicesBottom from '../components/Servicees/ServicesBottom'
const Services = () => {
    const cards=[
        {
            text1:'Search engine',
            text2:'optimization',
            cardbg:'#F3F3F3',
            textbg:'#B9FF66',
            imgurl:card1,
            textColor:'black'
        },
        {
            text1:'Pay-per-click',
            text2:'advertising',
            cardbg:'#B9FF66',
            textbg:'#F3F3F3',
            imgurl:card2,
            textColor:'black'
        },
        {
            text1:'Social Media',
            text2:'Marketing',
            cardbg:'#191A23',
            textbg:'#F3F3F3',
            imgurl:card3,
            textColor:'white'
        },
        {
            text1:'Email',
            text2:'Marketing',
            cardbg:'#F3F3F3',
            textbg:'#B9FF66',
            imgurl:card4,
            textColor:'black'
        },
        {
            text1:'Content',
            text2:'Creation',
            cardbg:'#B9FF66',
            textbg:'#F3F3F3',
            imgurl:card5,
            textColor:'black'
        },
        {
            text1:'Analytics and ',
            text2:'Tracking',
            cardbg:'#191A23',
            textbg:'#B9FF66',
            imgurl:card6,
            textColor:'white'
        },
        

    ]
    return (
        <div id='services' className='w-full  py-[5vw]'>
            <ServicesHeading />
            <div className='w-full flex flex-wrap gap-5 justify-between'>
                {cards.map((e)=>{
                   return <ServicesCard dets={e} />
                })}
                
            </div>
            <ServicesBottom/>
        </div>
    )
}

export default Services
