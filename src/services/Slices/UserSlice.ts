import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TUser } from '../../utils/types';
import { getUserApi, logoutApi } from '../../utils/burger-api';
import { deleteCookie } from '../../utils/cookie';

export type TUserState = {
  data: TUser | null;
  isLoading: boolean;
  error: string | null;
  isAuthChecked: boolean;
};

const initialState: TUserState = {
  data: null,
  isLoading: false,
  error: null,
  isAuthChecked: false
};

export const fetchUser = createAsyncThunk<TUser, void, { rejectValue: string }>(
  'user/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserApi();
      if (response && response.success) {
        return response.user;
      }
      return rejectWithValue('Не удалось получить данные пользователя');
    } catch (error: unknown) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка сервера'
      );
    }
  }
);

export const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutApi();
      deleteCookie('accessToken');
      deleteCookie('refreshToken');
      if (response.success) {
        return;
      }
      return rejectWithValue('Не удалось выйти');
    } catch (error: unknown) {
      deleteCookie('accessToken');
      deleteCookie('refreshToken');
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка сервера'
      );
    }
  }
);

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<TUser>) => {
      state.data = action.payload;
      state.error = null;
    },
    setUser: (state, action: PayloadAction<TUser>) => {
      state.data = action.payload;
      state.error = null;
    },
    clearUser: (state) => {
      state.data = null;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.isAuthChecked = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Ошибка при загрузке пользователя';
        state.isAuthChecked = true;
        state.data = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.data = null;
        state.error = null;
        state.isAuthChecked = true;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.data = null;
        state.error = action.payload || 'Ошибка выхода';
        state.isAuthChecked = true;
      });
  }
});

export default userSlice.reducer;
export const {
  setUser,
  clearUser,
  setError,
  clearError,
  setAuthChecked,
  updateUser
} = userSlice.actions;
