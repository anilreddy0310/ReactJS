import { useFavorites } from "../hooks/FavoritesContext";
import Card from "../Components/Card";
import { Typography, Box } from "@mui/material";
import { useState } from "react";
import UserDetailsModal from "./UserDetails";

const Favorites = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <Box p={2}>
      <Typography variant="h4" gutterBottom>
        Favorite Users ({favorites.length})
      </Typography>
      {favorites.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {favorites.map((user) => (
            <Card
              key={user.login.uuid}
              name={`${user.name.first} ${user.name.last}`}
              email={user.email}
              image={user.picture.medium}
              isFavorite={isFavorite(user.login.uuid)}
              onFavoriteToggle={() => toggleFavorite(user)}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </div>
      ) : (
        <Typography>No favorite users yet.</Typography>
      )}
      {selectedUser && (
        <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </Box>
  );
};

export default Favorites;
