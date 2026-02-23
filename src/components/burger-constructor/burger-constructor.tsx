import { FC, useMemo, useState, useEffect } from 'react';
import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useSelector, useDispatch } from '../../services/store';
import {
  selectBun,
  selectIngredients
} from '../../services/Selectors/ConstructorSelectors';
import {
  selectOrderRequest,
  selectOrderModalData
} from '../../services/Selectors/OrderSelectors';
import {
  createOrder,
  clearOrderModalData
} from '../../services/Slices/OrdersSlice';
import { clearConstructor } from '../../services/Slices/ConstructorIngredientSlice';
import { useNavigate, useLocation } from 'react-router-dom';

export type TConstructorItems = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
};

export const BurgerConstructor: FC = () => {
  const [isOrderCreated, setIsOrderCreated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const dispatch = useDispatch();

  const bun = useSelector(selectBun);
  const ingredients = useSelector(selectIngredients);
  const orderRequest = useSelector(selectOrderRequest);
  const orderModalData = useSelector(selectOrderModalData);

  const constructorItems: TConstructorItems = useMemo(
    () => ({
      bun,
      ingredients
    }),
    [bun, ingredients]
  );

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) return;
    const ingredientIds = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((ing) => ing._id),
      constructorItems.bun._id
    ];
    dispatch(createOrder(ingredientIds));
  };

  const closeOrderModal = () => {
    // navigate(-1);
    dispatch(clearOrderModalData());
    setIsOrderCreated(false);
  };

  useEffect(() => {
    if (orderModalData && !isOrderCreated) {
      dispatch(clearConstructor());
      setIsOrderCreated(true);
    }
  }, [orderModalData, dispatch, isOrderCreated]);

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  //return null;

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
