import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { login as apiLogin } from '../services/api';
import { AUTH_STORAGE_KEY, REMEMBER_KEY, AUTH_USERNAME_KEY } from '../constants';

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(REMEMBER_KEY) === 'true' ? localStorage : sessionStorage;
  } catch {
    return sessionStorage;
  }
}

function loadStoredToken(): string | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const data = storage.getItem(AUTH_STORAGE_KEY);
    if (!data) return null;
    const parsed = JSON.parse(data);
    return parsed?.accessToken ?? null;
  } catch {
    return null;
  }
}

export interface AuthState {
  token: string | null;
  username: string | null;
  rememberMe: boolean;
  error: string | null;
}

const storedToken = loadStoredToken();

const initialState: AuthState = {
  token: storedToken,
  username: getStorage()?.getItem(AUTH_USERNAME_KEY) ?? null,
  rememberMe: localStorage.getItem(REMEMBER_KEY) === 'true',
  error: null,
};

export const login = createAsyncThunk(
  'auth/login',
  async (
    { username, password, rememberMe }: { username: string; password: string; rememberMe: boolean },
    { rejectWithValue }
  ) => {
    try {
      const data = await apiLogin(username, password);

      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(AUTH_USERNAME_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_USERNAME_KEY);

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ accessToken: data.accessToken }));
      storage.setItem(AUTH_USERNAME_KEY, data.username);
      localStorage.setItem(REMEMBER_KEY, String(rememberMe));

      return { token: data.accessToken, username: data.username, rememberMe };
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Ошибка авторизации');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.username = null;
      state.error = null;
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(AUTH_USERNAME_KEY);
      localStorage.removeItem(REMEMBER_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_USERNAME_KEY);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.rememberMe = action.payload.rememberMe;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.error = (action.payload as string) || 'Ошибка авторизации';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export default authSlice.reducer;
