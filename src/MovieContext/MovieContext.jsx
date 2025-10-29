import React, { createContext, useState } from "react";
import { moviesData } from "../data";

//create context
export const MovieContext = createContext();

const MovieContextProvider = ({children}) => {
    const [movies, setMovies] = useState(moviesData)
    const [filteredMovies, setFilteredMovies] = useState(moviesData)

    const searchMovies = (search) => {
        if(search === "") {
            setFilteredMovies(movies)
        } else {
            const filtered = movies.filter((movie)=> {
                return movie.title.toLowerCase().includes(search.toLowerCase())
            })
            setFilteredMovies(filtered)

        }
    }

    return(
        <MovieContext.Provider value={{ movies, searchMovies, filteredMovies}}>
            {children}
        </MovieContext.Provider>
    )
}

export default MovieContextProvider