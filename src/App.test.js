import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { companyFor } from './context/EmployeeContext';

const employee = {
  login: { uuid: 'abc-123' },
  name: { first: 'Dana', last: 'Levi' },
  dob: { age: 30 },
  email: 'dana@example.com',
  phone: '050-0000000',
  picture: { thumbnail: 'x.jpg' },
  location: {
    city: 'Haifa',
    country: 'Israel',
    street: { number: 1, name: 'Herzl' },
    coordinates: { latitude: '32.8', longitude: '35.0' },
  },
};

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ results: [employee] }) })
  );
});

test('loads employees and shows them on the home page', async () => {
  render(<App />);
  expect(await screen.findByText('Dana Levi')).toBeInTheDocument();
});

test('company is stable for the same employee', () => {
  expect(companyFor('abc-123')).toBe(companyFor('abc-123'));
});

test('toggling favorite saves to localStorage', async () => {
  render(<App />);
  fireEvent.click(await screen.findByText('Save Favorite'));
  expect(screen.getByText('Unfavorite')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('favorites'))).toHaveLength(1);
});
