import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('axios', () => ({
  get: jest.fn(() => new Promise(() => {})),
}));

test('renders the five prayers', () => {
  render(<App />);
  expect(screen.getByText('الفجر')).toBeInTheDocument();
  expect(screen.getByText('العشاء')).toBeInTheDocument();
});
