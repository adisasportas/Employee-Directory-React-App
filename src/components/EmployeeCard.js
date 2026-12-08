import { useNavigate } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';

// Matches the class names in HomePage.css ("employee") and FavoritesPage.css ("favorites")
const CLASSES = {
  employee: {
    item: 'employee-item',
    thumbnail: 'employee-thumbnail',
    details: 'employee-details',
    favorite: 'favorite-button',
  },
  favorites: {
    item: 'favorites-item',
    thumbnail: 'favorites-thumbnail',
    details: 'favorites-details',
    favorite: 'favorites-button',
  },
};

export default function EmployeeCard({ employee, variant = 'employee', showCompany = false }) {
  const { addToFavorites, isFavorite } = useEmployees();
  const navigate = useNavigate();
  const css = CLASSES[variant];
  const { first, last } = employee.name;

  return (
    <li className={css.item}>
      <img src={employee.picture.thumbnail} alt={first} className={css.thumbnail} />
      <div className={css.details}>
        <h5>
          {first} {last}
        </h5>
        <p>Age: {employee.dob.age}</p>
        <p>
          Location: {employee.location.city}, {employee.location.country}
        </p>
        {showCompany && <p>Company: {employee.company}</p>}
        <button onClick={() => addToFavorites(employee)} className={css.favorite}>
          {isFavorite(employee.login.uuid) ? 'Unfavorite' : 'Save Favorite'}
        </button>
        <button
          className="details-button"
          onClick={() => navigate(`/employee/${employee.login.uuid}`)}
        >
          More Details
        </button>
      </div>
    </li>
  );
}
