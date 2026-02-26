import React from 'react'
import WorkingProcessHeading from '../components/WorkingProcess/WorkingProcessHeading'
import WorkingCard from '../components/WorkingProcess/WorkingCard'

const WorkingProcess = () => {
    const cardsDets=[
        {
            Srno : '01' ,
            Name:'Consultation',
        },
         {
            Srno:'02' ,
            Name:'Research and Strategy Development',
        },
         {
            Srno:'03' ,
            Name:'Implementation',
        },
         {
            Srno:'04',
            Name:'Monitoring and Optimization',
        },
         {
            Srno:'05',
            Name:'Reporting and Communication',
        },
         {
            Srno:'06',
            Name:'Continual Improvement',
        },
    ]
  return (
    <div className=' py-[7vw] '>
        <WorkingProcessHeading/>
        {cardsDets.map((e)=>{
            return <WorkingCard dets={e}/>
        })}
      
    </div>
  )
}

export default WorkingProcess
