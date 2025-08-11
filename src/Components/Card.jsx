import React from "react";

const Card = ({ name, email, image, onClick, isFavorite, onFavoriteToggle }) => {
  return (
    <div className="profile-card" onClick={onClick} style={{ position: "relative" }}>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{email}</p>
      <div
        className={`favorite-heart ${isFavorite ? 'favorite' : ''}`}
        onClick={(e) => {
          e.stopPropagation(); // Prevent card click
          onFavoriteToggle();
        }}
        aria-label={isFavorite ? "Unmark favorite" : "Mark favorite"}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => {
          if (e.key === "Enter") onFavoriteToggle();
        }}
      >
        {isFavorite ? "❤️" : "🤍"}
      </div>
    </div>
  );
};

export default Card;
