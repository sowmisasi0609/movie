import React from "react";
import MovieList from "./components/MovieList";

const movies = [
  {
    id: 1,
    title: "7am Arivu",
    genre: "Sci-Fi",
    rating: 8.8,
    isTrending: true,
    poster: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    title: "KGF",
    genre: "Action",
    rating: 9.0,
    isTrending: true,
    poster: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    title: "Avatar",
    genre: "Adventure",
    rating: 7.8,
    isTrending: true,
    poster: "https://via.placeholder.com/150"
  }
];

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie Recommendation System</h1>
      <MovieList movies={movies} />
    </div>
  );
};

export default App;

