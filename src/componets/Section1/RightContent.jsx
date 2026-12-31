import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {

  return (
    <div id="right" className='overflow-x-auto h-[90%] flex flex-nowrap gap-10 w-2/3 p-4 bg-blue-200 rounded-3xl  '>
      {props.user.map(function(elem,idx){
      return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro}/>
    })}
          
        

    </div>
  )
}

export default RightContent
