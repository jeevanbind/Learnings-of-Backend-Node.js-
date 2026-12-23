// axios ko install karange("npm i axios") aur usse import karange feed.jsx me (feed me ek aur hook use karange "useEffect" taki hamare jo api rahegi wo ek baar call hoo agar useEffect nahi use kiya to api multiple times continously call hoti rahe ge)aur uske baad hum use karange get method ke saath api call karne ke liye

import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const[posts, setPosts] = useState([
        {
            _id:"1",
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm1oNrUEIKAr4rXPdbJLbu12mVAqtg124nV5nWByav9g&s=10",
            caption:"This is my first post"
        }
    ])
// [] dependency array isliye use kiya taki api ek baar call ho aur uske baad useEffect ke ander jo bhi code hoga wo run ho jaaye
    useEffect(()=>{

      axios.get("http://localhost:3000/posts")
      .then((res)=>{
      /*console.log(res.data)*/
        setPosts(res.data.posts)
      })

    },[])

  return (
    <section className="feed-section">
    {
        posts.length > 0 ? (
        posts.map((post) => (
        <div key={post._id} className="post-card">
        <img src={post.image} alt={post.caption} />
        <h1>{post.caption}</h1>
      </div>
    ))
)  :  (
        <h1>No posts yet.</h1>)
  }

    </section>
  )
}

export default Feed
