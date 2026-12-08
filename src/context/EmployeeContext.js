import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchEmployees } from '../api/api';

const EmployeeContext = createContext();

const getInitialFavorites = () => {
  try {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  } catch {
    return [];
  }
};

// Mock company list
export const companies = ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Apple'];

// Pick a company from the employee id so it stays the same after a refresh
export const companyFor = (uuid = '') => {
  let hash = 0;
  for (const ch of uuid) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return companies[hash % companies.length];
};

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [favorites, setFavorites] = useState(getInitialFavorites);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const data = await fetchEmployees();
        setEmployees((data || []).map(emp => ({ ...emp, company: companyFor(emp.login?.uuid) })));
      } catch (err) {
        setError('Failed to fetch employees.');
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Toggles an employee in the favorites list
  const addToFavorites = (employee) => {
    setFavorites(prev =>
      prev.some(fav => fav.login.uuid === employee.login.uuid)
        ? prev.filter(fav => fav.login.uuid !== employee.login.uuid)
        : [...prev, employee]
    );
  };

  const isFavorite = (employeeId) => favorites.some(fav => fav.login.uuid === employeeId);

  return (
    <EmployeeContext.Provider value={{ employees, setEmployees, favorites, addToFavorites, isFavorite, loading, error }}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployees = () => useContext(EmployeeContext);
