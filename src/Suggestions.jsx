import React from 'react'
import { useEffect, useState } from 'react'
import Posts from './Posts';
import axios from 'axios'

 function Suggestions() {

  const [profile, setprofile] = useState(null);

  const [suggestions, setSuggestions] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:3000/profile')
    .then((data)=>data.json())
    .then((data)=>setprofile(data))
    .catch((error)=>console.error('Error fetching profile:', error))

    fetch('http://localhost:3000/suggestions')
    .then((data)=>data.json())
    .then((data)=>setSuggestions(data))
    .catch((error)=>console.error('Error fetching suggestions:', error))


  },[])

  const handleFollow = async(id,username)=>{
    axios.post('http://localhost:3000/followers',{"id":id, "username": username})
    .then(alert('followed'))
    .catch((err)=> console.log(err))
  }





  return (
    <div>
      <div className="suggestions w-75 m-3 ">

        {profile?
      <div className='d-flex'>
            <img className="dp rounded-circle" src={profile.profile_pic}/>
            <h5>{profile.username}</h5>
            <small className="ms-auto text-primary">Switch</small>
          
      </div>:<div>loading</div>}

      <div className='d-flex'>
        <p>Suggested for you</p>
        <b className='ms-auto'>See All</b>
      </div>




      {suggestions.length>0 ?  
      <div>{suggestions.map((suggestion)=>
        <div key={suggestion.id}>




            <div className='d-flex align-items-center mb-2'>
            <img className="dp rounded-circle" src={suggestion.profile_pic}/>
            <h5>{suggestion.username}</h5>
            <a className='text-primary ms-auto' onClick={()=>{handleFollow(suggestion.id,suggestion.username)}}>Follow</a>
          
            </div>

          





          
        </div>
      
        )}
      </div>
        
        :<div>Loading...</div>}







      </div>
    



      
    </div>
  )
}

export default Suggestions
