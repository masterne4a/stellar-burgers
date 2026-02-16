import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';

export const selectFeedsOrders = (state: RootState) => state.feeds.orders;
export const selectFeedsTotal = (state: RootState) => state.feeds.total;
export const selectFeedsTotalToday = (state: RootState) =>
  state.feeds.totalToday;
export const selectFeedsIsLoading = (state: RootState) => state.feeds.isLoading;
export const selectFeedsError = (state: RootState) => state.feeds.error;

export const selectReadyOrders = createSelector(selectFeedsOrders, (orders) =>
  orders
    .filter((item) => item.status === 'done')
    .map((item) => item.number)
    .slice(0, 20)
);

export const selectPendingOrders = createSelector(selectFeedsOrders, (orders) =>
  orders
    .filter((item) => item.status === 'pending')
    .map((item) => item.number)
    .slice(0, 20)
);

export const selectFeedStats = createSelector(
  [selectFeedsTotal, selectFeedsTotalToday],
  (total, totalToday) => ({ total, totalToday })
);
