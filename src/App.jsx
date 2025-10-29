import React from 'react'
import Login from './component/Login/Login'
import HomePage from './Pages/HomePage/HomePage'
import { Routes, Route } from 'react-router'
import './App.css'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="login" element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App
