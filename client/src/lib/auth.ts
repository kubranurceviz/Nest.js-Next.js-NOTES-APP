import { redirect } from 'next/navigation';
import Cookies from 'js-cookie';

export const getAuthToken = () => {
  return Cookies.get('token');
};

export const setAuthToken = (token: string) => {
  Cookies.set('token', token, { expires: 7 });
};

export const removeAuthToken = () => {
  Cookies.remove('token');
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const requireAuth = () => {
  if (!isAuthenticated()) {
    redirect('/login');
  }
};