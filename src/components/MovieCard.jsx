import React from "react";

const MovieCard = ({ title, genre, rating, isTrending, poster, children }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width: "200px", borderRadius: "8px", boxShadow: "2px 2px 8px rgba(0,0,0,0.1)" }}>
      <img src={poster} alt={title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{title}</h3>
      <p>Genre: {genre}</p>
      <p style={{ color: rating > 8 ? "green" : "black" }}>
        Rating: {"⭐".repeat(Math.round(rating))} ({rating})
      </p>
      {isTrending && <span style={{ color: "orange", fontWeight: "bold" }}>Trending</span>}
      {rating >= 8.5 && <div style={{ color: "blue", fontWeight: "bold" }}>Top Rated</div>}
      <div>{children}</div>
    </div>

  );
};

export default MovieCard;
