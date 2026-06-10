import React from 'react'
import { useEffect, useState } from 'react'

function Posts() {
const [posts, setPosts] = useState([]);

useEffect(()=>{
    fetch('http://localhost:3000/posts')
    .then((data)=>data.json())
    .then((data)=>setPosts(data))
    .catch((err)=>console.log(err))
},[])

  return (
    <div className='d-flex justify-content-center flex-column align-items-center'>
        {posts.length>0 ?  
      <div>{posts.map((post)=>
        <div className='my-3' key={post.id}>




            <div className='d-flex align-items-center mb-2'>
            <img className="dp rounded-circle" src={post.user.profile_pic}/>
            <h5>{post.user.username}</h5>
          
            </div>

          <img src={post.image} alt="Post Image" className='image'/>

          <div> 
            <i className="bi bi-heart"></i>
            <i class="bi bi-chat"></i>
            <i class="bi bi-send"></i>
          </div>

          <div>
            <p>{post.likes} likes</p>
            <p>{post.caption}</p>
          </div>





          
        </div>
      
        )}
      </div>
        
        :<div>Loading...</div>}
      
    </div>
  )
}

export default Posts;
