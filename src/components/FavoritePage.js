import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FavoritesPage = ({ username }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!username) return;
    axios
      .get(`http://localhost:5000/api/favorites/${username}`)
      .then((res) => setFavorites(res.data))
      .catch((err) => console.error(err));
  }, [username]);

  if (!username) return <p>Please login to see your favorites.</p>;

  return (
    <div>
      <h2>{username}'s Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="card-grid">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="destination-card"
            >
              <img
                src={fav.image_url}
                alt={fav.destination_name}
              />
              <h3>{fav.destination_name}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
