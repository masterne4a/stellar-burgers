import { FC, useEffect, useCallback } from 'react';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useSelector, useDispatch } from '../../services/store';
import {
  selectFeedsOrders,
  selectFeedsIsLoading
} from '../../services/Selectors/FeedsSelectors';
import { fetchFeedsData } from '../../services/Slices/FeedsSlice';

export const Feed: FC = () => {
  const orders = useSelector(selectFeedsOrders);
  const isLoading = useSelector(selectFeedsIsLoading);
  const dispatch = useDispatch();

  const handleGetFeeds = useCallback(() => {
    dispatch(fetchFeedsData());
  }, [dispatch]);

  useEffect(() => {
    if (orders.length === 0) {
      handleGetFeeds();
    }
  }, [handleGetFeeds, orders.length]);

  if (isLoading && orders.length === 0) {
    return <Preloader />;
  }

  return <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />;
};
