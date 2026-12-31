import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'


const Page1Content = (props) => {
  return (
    <div className='py-3 px-17 h-[90vh] flex justify-between items-center gap-10'>
<LeftContent />
<RightContent user={props.user} tag={props.tag} intro={props.intro} />
    </div>
  ) 
}

export default Page1Content
