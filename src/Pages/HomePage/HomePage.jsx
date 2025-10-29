import React from 'react'
import Navbar from '../../component/Navbar/Navbar'
import Searchbar from '../../component/Searchbar/Searchbar'
import Movie from '../../component/Movie/Movie'
import './HomePage.css'

const HomePage = () => {
  return (
    <div className='home-container'>
      <Navbar/>
      <div>
        <Searchbar/>
        <Movie/>
      </div>
    </div>
  )
}

export default HomePage
