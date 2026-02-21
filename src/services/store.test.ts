import { expect, test } from '@jest/globals';
import { rootReducer } from './store';
import { configureStore } from '@reduxjs/toolkit';

test('Проверяю правильную инициализацию rootReducer', () => {
  const store = configureStore({ reducer: rootReducer });
  const unknownAction = { type: 'UNKNOWN_ACTION' };
  const state = rootReducer(undefined, unknownAction);
  expect(state).toBeDefined();
  expect(store.getState()).toBeDefined();
});
