import { feedsSlice, TFeedsState, fetchFeedsData } from './FeedsSlice';
import { expect, test } from '@jest/globals';

const initialState: TFeedsState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null
};

test('Проверяю pending', () => {
  const action = { type: fetchFeedsData.pending.type };
  const newState = feedsSlice.reducer(initialState, action);
  expect(newState.isLoading).toBe(true);
});

test('Проверяю fulfilled', () => {
  const mocData = {
    orders: [{ _id: '1', name: 'Order 1' }],
    total: 1,
    totalToday: 1
  };
  const action = { type: fetchFeedsData.fulfilled.type, payload: mocData };
  const pendingState = { ...initialState, isLoading: true };
  const newState = feedsSlice.reducer(pendingState, action);
  expect(newState.orders).toEqual(mocData.orders);
  expect(newState.total).toBe(mocData.total);
  expect(newState.totalToday).toBe(mocData.totalToday);
  expect(newState.isLoading).toBe(false);
});

test('Проверяю rejected', () => {
  const errorMessage = 'Ошибка загрузки данных';
  const action = { type: fetchFeedsData.rejected.type, payload: errorMessage };
  const pendingState = { ...initialState, isLoading: true };
  const newState = feedsSlice.reducer(pendingState, action);
  expect(newState.error).toBe(errorMessage);
  expect(newState.isLoading).toBe(false);
});
