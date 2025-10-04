import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  if (!movies || movies.length === 0) {
    return <h2>No Movies Found</h2>;
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} {...movie}>
          <p>User Review: Amazing movie!</p>
        </MovieCard>
      ))}
    </div>
  );
};

export default MovieList;
