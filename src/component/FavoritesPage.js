import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';
import '../CSS/FavoritesPage.css';

const FavoritesPage = () => {
  const { favorites, addToFavorites, isFavorite } = useEmployees();
  const navigate = useNavigate();

  return (
    <>
      <h1>Favorites</h1>
      {favorites.length === 0 && <p>No favorites yet.</p>}
      <ul className="favorites-list">
        {favorites.map((worker) => (
          <li key={worker.login.uuid} className="favorites-item">
            <img src={worker.picture.thumbnail} alt={worker.name.first} className="thumbnail" />
            <div className="details">
              <h5>{worker.name.first} {worker.name.last}</h5>
              <p>Age: {worker.dob.age}</p>
              <p>Location: {worker.location.city}, {worker.location.country}</p>
              <button onClick={() => addToFavorites(worker)}>
                {isFavorite(worker.login.uuid) ? 'Unfavorite' : 'Save Favorite'}
              </button>
              <button className="more-details details-button" onClick={() => navigate(`/employee/${worker.login.uuid}`)}>More Details</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default FavoritesPage;
