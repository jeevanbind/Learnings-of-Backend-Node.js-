import React from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {



  return (
    <div>
      <Router>
        <Routes>
          //Recently added
          <Route path="/" element={<Navigate to="/create-post" replace />} /> 
          <Route path="/create-post" element={<CreatePost/>} />
          <Route path="/feed" element={<Feed />} />
        </Routes>
      </Router>

    </div>
  )
}

export default App
