import React from 'react'
import {ArrowRight} from "lucide-react"
const RightCardContent = (props) => {
  return (
    <div>
    <div className='absolute top-0 left-0 h-full w-full  p-10 flex flex-col justify-between'>
    <h2 className='bg-white rounded-full text-2xl font-bold h-12 w-12  flex justify-center items-center'>{props.id+1}</h2>
    <div className="mt-auto mb-10">
      <p className='text-lg font-stretch-50% leading-normal text-white mb-2 '>{props.intro}</p>
    </div>
    <div className='flex justify-between items-center' >
      <button className='bg-blue-600 text-white font-medium px-7 py-2 rounded-full '>{props.tag}</button>
      <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full ml-18  '><ArrowRight /></button>
    </div>
    </div>
    </div>
  )
}

export default RightCardContent
