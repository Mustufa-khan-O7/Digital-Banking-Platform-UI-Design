import React from 'react'
import RightCardContent from './RightCardContent'


const RightCard = (props) => {
  return (
    <div id='move' className=" shrink-0 h-full w-80 rounded-4xl overflow-hidden relative">
     <img className="h-full w-full object-cover" src={props.img}></img>

<RightCardContent tag={props.tag} id={props.id} intro={props.intro}/>
    </div>
  )
}

export default RightCard
