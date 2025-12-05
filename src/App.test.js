import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SAT Test Generator heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/SAT Adaptive Test Generator/i);
  expect(headingElement).toBeInTheDocument();
});

