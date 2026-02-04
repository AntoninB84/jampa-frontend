import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { 
  login as loginAction, 
  register as registerAction, 
  logout as logoutAction,
  clearError,
} from '../store/authSlice';
import type { LoginCredentials, RegisterCredentials } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error, token } = useAppSelector(
    (state) => state.auth
  );

  const login = async (credentials: LoginCredentials) => {
    return dispatch(loginAction(credentials)).unwrap();
  };

  const register = async (credentials: RegisterCredentials) => {
    return dispatch(registerAction(credentials)).unwrap();
  };

  const logout = async () => {
    return dispatch(logoutAction()).unwrap();
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    token,
    login,
    register,
    logout,
    clearError: clearAuthError,
  };
};