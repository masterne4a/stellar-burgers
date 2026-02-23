import { TOrdersState, ordersSlice, fetchOrdersData } from './OrdersSlice';
import { expect, test } from '@jest/globals';

const initialState: TOrdersState = {
  orders: [],
  isLoading: false,
  error: null,
  orderRequest: false,
  orderModalData: null
};

test('Проверяю pending', () => {
  const action = { type: fetchOrdersData.pending.type };
  const newState = ordersSlice.reducer(initialState, action);
  expect(newState.isLoading).toBe(true);
});

test('Проверяю fulfilled', () => {
  const mocData = [
    { _id: '1', name: 'Order 1', status: 'done' },
    { _id: '2', name: 'Order 2', status: 'pending' }
  ];

  const action = { type: fetchOrdersData.fulfilled.type, payload: mocData };
  const pendingState = { ...initialState, isLoading: true };
  const newState = ordersSlice.reducer(pendingState, action);
  expect(newState.orders).toEqual(mocData);
  expect(newState.isLoading).toBe(false);
});

test('Проверяю rejected', () => {
  const errorMessage = 'Ошибка загрузки данных';
  const action = { type: fetchOrdersData.rejected.type, payload: errorMessage };
  const pendingState = { ...initialState, isLoading: true };
  const newState = ordersSlice.reducer(pendingState, action);
  expect(newState.error).toBe(errorMessage);
  expect(newState.isLoading).toBe(false);
});
