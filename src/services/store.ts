import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { userSlice } from './Slices/UserSlice';
import { ordersSlice } from './Slices/OrdersSlice';
import { ingredientSlice } from './Slices/IngredientSlice';
import { feedsSlice } from './Slices/FeedsSlice';
import { constructorIngredientSlice } from './Slices/ConstructorIngredientSlice';

import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';

const appReducer = combineReducers({
  user: userSlice.reducer,
  orders: ordersSlice.reducer,
  ingredients: ingredientSlice.reducer,
  feeds: feedsSlice.reducer,
  constructorIngredient: constructorIngredientSlice.reducer
});

export const rootReducer = (state: any, action: any) => {
  if (action && action.type === 'RESET_APP') {
    return appReducer(undefined, { type: '@@INIT' });
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

// Утилита для тестов: сброс состояния приложения до initial state
export const resetStore = () => {
  store.dispatch({ type: 'RESET_APP' });
};

export type RootState = ReturnType<typeof appReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch = () => dispatchHook<AppDispatch>();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
