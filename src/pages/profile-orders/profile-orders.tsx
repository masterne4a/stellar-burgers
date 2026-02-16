import { ProfileOrdersUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from '../../services/store';
import { selectOrders } from '../../services/Selectors/OrderSelectors';
import { fetchOrdersData } from '../../services/Slices/OrdersSlice';

export const ProfileOrders: FC = () => {
  const orders: TOrder[] = useSelector(selectOrders);
  const dispatch = useDispatch();

  const handleGetOrders = useCallback(() => {
    dispatch(fetchOrdersData());
  }, [dispatch]);

  useEffect(() => {
    if (orders.length === 0) {
      handleGetOrders();
    }
  }, [handleGetOrders, orders.length]);

  return <ProfileOrdersUI orders={orders} />;
};
