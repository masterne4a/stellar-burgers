import { createSlice } from '@reduxjs/toolkit';
import { TConstructorIngredient } from '../../utils/types';
import { PayloadAction } from '@reduxjs/toolkit';

export type TConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
  totalPrice: number;
};

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
  totalPrice: 0
};

const calculateTotalPrice = (
  bun: TConstructorIngredient | null,
  ingredients: TConstructorIngredient[]
): number => {
  const bunPrice = bun ? bun.price * 2 : 0;
  const ingredientsPrice = ingredients.reduce(
    (sum, ingredient) => sum + ingredient.price,
    0
  );
  return bunPrice + ingredientsPrice;
};

export const constructorIngredientSlice = createSlice({
  name: 'constructorIngredient',
  initialState,
  reducers: {
    addIngredient: (state, action: PayloadAction<TConstructorIngredient>) => {
      const ingredient = action.payload;

      // Если это булка, обрабатываем отдельно
      if (ingredient.type === 'bun') {
        // Если уже есть булка, заменяем ее
        if (state.bun) {
          state.totalPrice -= state.bun.price * 2;
        }
        state.bun = ingredient;
        state.totalPrice += ingredient.price * 2;
      } else {
        // Обычный ингредиент
        state.ingredients.push(ingredient);
        state.totalPrice += ingredient.price;
      }
    },

    removeIngredient: (state, action: PayloadAction<string>) => {
      const idToRemove = action.payload;
      const index = state.ingredients.findIndex(
        (ingredient) => ingredient.id === idToRemove
      );

      if (index !== -1) {
        const removedIngredient = state.ingredients[index];
        state.ingredients.splice(index, 1);
        state.totalPrice -= removedIngredient.price;
      }
    },

    moveIngredient: (
      state,
      action: PayloadAction<{ fromIndex: number; toIndex: number }>
    ) => {
      const { fromIndex, toIndex } = action.payload;

      // Проверка индексов
      if (
        fromIndex < 0 ||
        fromIndex >= state.ingredients.length ||
        toIndex < 0 ||
        toIndex >= state.ingredients.length
      ) {
        return;
      }

      const [movedIngredient] = state.ingredients.splice(fromIndex, 1);
      state.ingredients.splice(toIndex, 0, movedIngredient);
    },

    setBun: (state, action: PayloadAction<TConstructorIngredient>) => {
      const newBun = action.payload;

      // Проверяем, что это действительно булка
      if (newBun.type !== 'bun') {
        return;
      }

      // Учитываем изменение цены
      if (state.bun) {
        state.totalPrice -= state.bun.price * 2;
      }

      state.bun = newBun;
      state.totalPrice += newBun.price * 2;
    },

    // Для массового добавления (из модального окна)
    addIngredients: (
      state,
      action: PayloadAction<TConstructorIngredient[]>
    ) => {
      const ingredients = action.payload;

      // Разделяем булки и остальные ингредиенты
      const buns = ingredients.filter((ing) => ing.type === 'bun');
      const otherIngredients = ingredients.filter((ing) => ing.type !== 'bun');

      // Берем последнюю булку (если их несколько)
      if (buns.length > 0) {
        const bun = buns[buns.length - 1];
        if (state.bun) {
          state.totalPrice -= state.bun.price * 2;
        }
        state.bun = bun;
        state.totalPrice += bun.price * 2;
      }

      // Добавляем остальные ингредиенты
      otherIngredients.forEach((ing) => {
        state.ingredients.push(ing);
        state.totalPrice += ing.price;
      });
    },

    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
      state.totalPrice = 0;
    }
  }
});

export const {
  addIngredient,
  removeIngredient,
  moveIngredient,
  setBun,
  addIngredients,
  clearConstructor
} = constructorIngredientSlice.actions;

export default constructorIngredientSlice.reducer;
