import {
  TIngredientState,
  ingredientSlice,
  fetchIngredients
} from './IngredientSlice';
import { expect, test } from '@jest/globals';

const initialState: TIngredientState = {
  data: [],
  isLoading: false,
  error: null
};

test('Проверяю pending', () => {
  const action = { type: fetchIngredients.pending.type };
  const newState = ingredientSlice.reducer(initialState, action);
  expect(newState.isLoading).toBe(true);
});

test('Проверяю fulfilled', () => {
  const mocData = [
    { _id: '1', name: 'Ingredient 1', type: 'main' },
    { _id: '2', name: 'Ingredient 2', type: 'sauce' }
  ];

  const action = { type: fetchIngredients.fulfilled.type, payload: mocData };
  const pendingState = { ...initialState, isLoading: true };
  const newState = ingredientSlice.reducer(pendingState, action);
  expect(newState.data).toEqual(mocData);
  expect(newState.isLoading).toBe(false);
});

test('Проверяю rejected', () => {
  const errorMessage = 'Ошибка загрузки данных';
  const action = {
    type: fetchIngredients.rejected.type,
    payload: errorMessage
  };
  const pendingState = { ...initialState, isLoading: true };
  const newState = ingredientSlice.reducer(pendingState, action);
  expect(newState.error).toBe(errorMessage);
  expect(newState.isLoading).toBe(false);
});
