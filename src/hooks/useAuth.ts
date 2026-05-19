import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './useStore';
import { loginUser, logout, clearError } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAppSelector(s => s.auth);

  const login = useCallback(async (username: string, password: string) => {
    const result = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(result)) navigate('/');
  }, [dispatch, navigate]);

  const logoutUser = useCallback(() => {
    dispatch(logout());
    navigate('/login');
  }, [dispatch, navigate]);

  const clear = useCallback(() => dispatch(clearError()), [dispatch]);

  return { user, loading, error, login, logout: logoutUser, clearError: clear };
};
