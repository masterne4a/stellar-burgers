import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';

export const selectConstructorState = (state: RootState) =>
  state.constructorIngredient;

export const selectBun = createSelector(
  selectConstructorState,
  (constructorState) => constructorState.bun
);

export const selectIngredients = createSelector(
  selectConstructorState,
  (constructorState) => constructorState.ingredients
);

export const selectTotalPrice = createSelector(
  selectConstructorState,
  (constructorState) => constructorState.totalPrice
);
