import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { login, logout, selectAuthError } from '../store/authSlice';

export function useAuth() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((s) => !!s.auth.token);
  const apiError = useAppSelector(selectAuthError);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/products', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (data: {
    username: string;
    password: string;
    rememberMe: boolean;
  }) => {
    const result = await dispatch(
      login({
        username: data.username.trim(),
        password: data.password,
        rememberMe: data.rememberMe,
      })
    );
    if (login.fulfilled.match(result)) {
      navigate('/products', { replace: true });
    }
  };

  const handleLogout = () => dispatch(logout());

  return { isAuthenticated, apiError, login: handleLogin, logout: handleLogout };
}
