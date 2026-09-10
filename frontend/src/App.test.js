import { render, screen } from '@testing-library/react';
import App from './App';
test('offers separate employee and customer entry routes', () => {
 render(<App />);
 expect(screen.getByRole('link', { name: 'Continue as Employee' })).toHaveAttribute('href','/login-employee');
 expect(screen.getByRole('link', { name: 'Continue as Customer' })).toHaveAttribute('href','/login-customer');
});
