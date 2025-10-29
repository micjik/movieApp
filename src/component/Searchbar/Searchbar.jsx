import React, { useState, useContext } from 'react'
import iconSearch from "../../assets/icon-search.svg"
import { MovieContext } from '../../MovieContext/MovieContext'

import "./Searchbar.css"

const Searchbar = () => {
  const [search, setSearch] = useState("")

  const {searchMovies} = useContext(MovieContext)

  const handleSearch = (e) => {
    setSearch(e.target.value)
    searchMovies(e.target.value)

  }
  return (
    <div className='search-input'>
      <img src={iconSearch} 
      className="search-icon" 
      alt="icon-search.svg"
      />
      <input 
      type="search"
       placeholder='Search for movies or Tv series'
       value={search}
       onChange={handleSearch} 
       />
    </div>
  )
}

export default Searchbar
