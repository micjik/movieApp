import React from "react";
import { useContext } from "react";
import { MovieContext } from "../../MovieContext/MovieContext";
import "./Movie.css";
import iconbookmarkempty from "../../assets/icon-bookmark-empty.svg";
import iconbookmarkfull from "../../assets/icon-bookmark-full.svg";
import iconCategoryTv from "../../assets/icon-category-movie.svg";
import iconCategoryMovie from "../../assets/icon-category-movie.svg";

const Movie = () => {
  const { filteredMovies } = useContext(MovieContext) 
  const filteredTrendingMovies = filteredMovies.filter((movie) => movie.isTrending);

  const filteredRegularMovies = filteredMovies.filter((movie)=> !movie.isTrending)


  
  return (
    <>
      <div className="movie-container">
        <h3>Trending</h3>
        <div className="movie-flex">
          {filteredTrendingMovies.map((movie) => {
            const { thumbnail, title, year, rating, category } = movie;
            return (
              <div className="movie-card" key={movie.title}>
                <img
                  src={movie.thumbnail.trending}
                  alt={movie.thumbnail.trending}
                />
                <div className="movie-details">
                <p>
                  <span>{movie.year}</span>
                  <span>. {movie.category}</span>
                  <span>{movie.rating}</span>
                </p>
                <h4>{movie.title}</h4>
                </div>
              </div>
               );
          })}
          </div>
            <h3>Recommended for you</h3>
           <div className="movie-grid">
            {filteredRegularMovies.map((movie)=> {
              const {thumbnail, title, year, rating, category} = movie;
              return (
                <div className="movie-card" key={movie.title}>
                <img
                  src={movie.thumbnail.regular}
                  alt={movie.thumbnail.regular}
                />
                
                <p>
                  <span>{movie.year}</span>
                  <span>.{movie.category}</span>
                  <span>{movie.rating}</span>
                </p>

                <h4>{movie.title}</h4>
                
              </div>
              )
            } )}
           </div>
      </div>
    </>
  );
};

export default Movie;
