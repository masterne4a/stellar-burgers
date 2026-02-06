import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';

export const selectOrders = (state: RootState) => state.orders.orders;

export const selectIsOrdersLoading = (state: RootState) =>
  state.orders.isLoading;
export const selectOrdersError = (state: RootState) => state.orders.error;
export const selectOrderRequest = (state: RootState) =>
  state.orders.orderRequest;
export const selectOrderModalData = (state: RootState) =>
  state.orders.orderModalData;

export const selectTotalOrdersCount = createSelector(
  selectOrders,
  (orders) => orders.length
);
