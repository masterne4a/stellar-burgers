import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';

export const selectUserData = (state: RootState) => state.user.data;
export const selectUser = (state: RootState) => state.user.data?.name;
export const selectIsUserLoading = (state: RootState) => state.user.isLoading;
export const selectUserError = (state: RootState) => state.user.error;
export const selectIsAuthChecked = (state: RootState) =>
  state.user.isAuthChecked;

export const selectIsUserAuthenticated = createSelector(
  selectUserData,
  (userData) => !!userData
);
