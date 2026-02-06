import { FC, useMemo, useEffect } from 'react';
import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { TIngredient } from '@utils-types';
import { selectIngredientData } from '../../services/Selectors/IngredientSelectors';
import { useSelector } from '../../services/store';
import { selectOrders } from '../../services/Selectors/OrderSelectors';
import { selectFeedsOrders } from '../../services/Selectors/FeedsSelectors';
import { useParams } from 'react-router-dom';
import { useDispatch } from '../../services/store';
import { fetchFeedsData } from '../../services/Slices/FeedsSlice';
import { fetchOrdersData } from '../../services/Slices/OrdersSlice';
import { selectIsUserAuthenticated } from '../../services/Selectors/UserSelectors';

import { TOrder } from '../../utils/types';

export const OrderInfo: FC = () => {
  const params = useParams<{ id?: string; number?: string }>();
  const id = params.id ?? params.number;
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsUserAuthenticated);
  const userOrders: TOrder[] = useSelector(selectOrders);
  const feedOrders: TOrder[] = useSelector(selectFeedsOrders);
  const allOrders: TOrder[] = [...userOrders, ...feedOrders];

  // При прямом заходе на страницу деталей заказа гарантируем загрузку данных заказов
  useEffect(() => {
    if (feedOrders.length === 0) {
      dispatch(fetchFeedsData());
    }
    if (isAuthenticated && userOrders.length === 0) {
      dispatch(fetchOrdersData());
    }
  }, [dispatch, feedOrders.length, isAuthenticated, userOrders.length]);

  /** TODO: взять переменные orderData и ingredients из стора */
  const orderData = useMemo(
    () =>
      allOrders.find(
        (order) => order._id === id || order.number === Number(id)
      ),
    [allOrders, id]
  );

  const ingredients: TIngredient[] = useSelector(selectIngredientData);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = {
      [key: string]: TIngredient & { count: number };
    };

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total
    };
  }, [orderData, ingredients]);

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
