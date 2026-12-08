import { useMemo, useState } from 'react';
import { useEmployees } from '../context/EmployeeContext';
import EmployeeCard from './EmployeeCard';
import '../CSS/HomePage.css';

export default function HomePage() {
  const { employees, loading, error } = useEmployees();
  const [searchTerm, setSearchTerm] = useState('');

  // Derived values - no extra state or effects needed
  const companies = useMemo(() => [...new Set(employees.map((e) => e.company))], [employees]);
  const filteredEmployees = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return employees.filter((e) => e.company.toLowerCase().includes(term));
  }, [employees, searchTerm]);

  return (
    <>
      <form className="search-form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Search by company"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          list="companies"
          className="search-input"
        />
        <datalist id="companies">
          {companies.map((company) => (
            <option key={company} value={company} />
          ))}
        </datalist>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {loading && <div>Loading employees...</div>}
      {error && <div className="error-message">{error}</div>}
      {!loading && !error && filteredEmployees.length === 0 && <p>No employees found.</p>}
      <ul className="employee-list">
        {filteredEmployees.map((employee) => (
          <EmployeeCard key={employee.login.uuid} employee={employee} showCompany />
        ))}
      </ul>
    </>
  );
}
