import { useEmployees } from '../context/EmployeeContext';
import EmployeeCard from './EmployeeCard';
import '../CSS/FavoritesPage.css';

export default function FavoritesPage() {
  const { favorites } = useEmployees();

  return (
    <div className="favorites-container">
      <h1 className="favorites-title">Favorites</h1>
      {favorites.length === 0 && <p>No favorites yet.</p>}
      <ul className="favorites-list">
        {favorites.map((employee) => (
          <EmployeeCard key={employee.login.uuid} employee={employee} variant="favorites" />
        ))}
      </ul>
    </div>
  );
}
