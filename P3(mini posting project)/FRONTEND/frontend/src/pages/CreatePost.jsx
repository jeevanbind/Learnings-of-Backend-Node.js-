import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom' //post create hote hi user feed pe apne app navigate hoga 

const CreatePost = () => {

  const navigate = useNavigate(); //using useNavigate hook to navigate to feed page after post creation

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior(taki image upload karne pe pura website reload na ho)

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
      .then((res) => {

         navigate("/feed"); // Navigate to the feed page after successful post creation

        console.log(res);
        
        // alert("Post created successfully");
        // e.target.reset(); // Reset the form after successful submission
      })
      .catch((err) => {
        console.log(err);
        alert("Error creating post");
      });
    }

  return (
    <section className="create-post-section">
        <h1>Create Post</h1>

        <form onSubmit={handleSubmit}>

            <input type="file" name="image" accept="image/*" /> 
            <input type="text" name="caption" placeholder="Enter caption" required />
            <button type="submit">Create Post</button>
        </form>
    </section>
  )
}

export default CreatePost
