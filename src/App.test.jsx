import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

test('shows the navbar with sign in and sign up links', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  expect(screen.getByRole('link', { name: /task manager/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'SignIn' })).toHaveAttribute('href', '/signin');
  expect(screen.getByRole('link', { name: 'SignUp' })).toHaveAttribute('href', '/signup');
});
