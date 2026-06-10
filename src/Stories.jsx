import React from 'react'
import { useEffect, useState } from 'react'
import {useParams, Link, useNavigate} from 'react-router-dom'


 function Stories() {

  const [stories, setStories]= useState([]);
  const navigate=useNavigate()
  let tot=0;
  


  useEffect(()=>{
    fetch('http://localhost:3000/story')
    .then((data)=>data.json())
    .then((data)=>setStories(data))
    .catch((err)=>console.log(err))
  })


  return (
    <div className='story d-flex' >
      <div className='d-none'>
        {tot= stories.length}
      </div>
      {
        stories.length > 0? stories.map((story)=>(<div key={story.id} className=' mx-2' onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}>
           <div className='gradient-border'>

            <img src={story.user.profile_pic} className='story-dp rounded-circle ' />
            
            </div> 
           <p className='text-truncate' style={{width:"50px"}}>{story.user.username}</p>
           
           </div>))
           :<small>Loading...</small>
      }

      
        
    </div>
  )
}

export default Stories
