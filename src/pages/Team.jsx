import React from 'react'
import TeamHeading from '../components/team/TeamHeading'
import TeamCard from '../components/team/TeamCard'
import img01 from '../img/team01.png'
import img02 from '../img/team02.png'
import img03 from '../img/team03.png'
import img04 from '../img/team04.png'
import img05 from '../img/team05.png'
import img06 from '../img/team06.png'
const Team = () => {
    const team =[
  {
    name: "John Smith",
    img:img01,
    title: "CEO and Founder",
    description: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy"
    
  },
  {
    name: "Jane Doe",
    img:img02,
    title: "Director of Operations",
    description: "7+ years of experience in project management and team leadership. Strong organizational and communication skills"
  },
  {
    name: "Michael Brown",
    img:img03,
    title: "Senior SEO Specialist",
    description: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization"
  },
  {
    name: "Emily Johnson",
    img:img04,
    title: "PPC Manager",
    description: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis"
  },
  {
    name: "Brian Williams",
    img:img05,
    title: "Social Media Specialist",
    description: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement"
  },
  {
    name: "Sarah Kim",
    img:img06,
    title: "Content Creator",
    description: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries"
  }
]
    return (
        <div className=''>
            <TeamHeading />
            <div className='flex justify-between gap-5 md:gap-0 md:flex-wrap md:overflow-hidden overflow-scroll'>
               {team.map((e)=>{
                return <TeamCard dets={e}/>
               })}
            </div>
        </div>
    )
}

export default Team
