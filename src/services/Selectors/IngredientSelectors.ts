import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';
import { TTabMode } from '@utils-types';

export const selectIngredientData = (state: RootState) =>
  state.ingredients.data;
export const selectIsIngredientLoading = (state: RootState) =>
  state.ingredients.isLoading;
export const selectIngredientError = (state: RootState) =>
  state.ingredients.error;

export const selectIngredientById = (id: string) =>
  createSelector(selectIngredientData, (ingredients) =>
    ingredients.find((ingredient) => ingredient._id === id)
  );

export const selectIngredientsByType = (type: TTabMode) =>
  createSelector(selectIngredientData, (ingredients) =>
    ingredients.filter((ingredient) => ingredient.type === type)
  );

// Конкретные селекторы для каждого типа
export const selectBuns = selectIngredientsByType('bun');
export const selectSauces = selectIngredientsByType('sauce');
export const selectMains = selectIngredientsByType('main');
