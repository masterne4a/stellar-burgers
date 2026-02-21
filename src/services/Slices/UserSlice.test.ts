import { TUserState, userSlice, fetchUser } from './UserSlice';
import { expect, test } from '@jest/globals';

const initialState: TUserState = {
  data: null,
  isLoading: false,
  error: null,
  isAuthChecked: false
};

test('Проверяю pending', () => {
  const action = { type: fetchUser.pending.type };
  const newState = userSlice.reducer(initialState, action);
  expect(newState.isLoading).toBe(true);
});

test('Проверяю fulfilled', () => {
  const mocData = {
    name: 'John Doe',
    email: 'john@example.com'
  };
  const action = { type: fetchUser.fulfilled.type, payload: mocData };
  const pendingState = { ...initialState, isLoading: true };
  const newState = userSlice.reducer(pendingState, action);
  expect(newState.data).toEqual(mocData);
  expect(newState.isLoading).toBe(false);
});

test('Проверяю rejected', () => {
  const errorMessage = 'Ошибка загрузки данных';
  const action = { type: fetchUser.rejected.type, payload: errorMessage };
  const pendingState = { ...initialState, isLoading: true };
  const newState = userSlice.reducer(pendingState, action);
  expect(newState.error).toBe(errorMessage);
  expect(newState.isLoading).toBe(false);
});
