import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('updates search state when typing in search bar', () => {
  render(<App />);
  const searchInput = screen.getByPlaceholderText(/Search Projects/i);
  fireEvent.change(searchInput, { target: { value: 'Project 1' } });
  expect(searchInput.value).toBe('Project 1');
});