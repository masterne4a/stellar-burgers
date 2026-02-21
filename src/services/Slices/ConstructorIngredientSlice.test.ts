import { expect, test, describe } from '@jest/globals';
import {
  constructorIngredientSlice,
  TConstructorState,
  addIngredient,
  removeIngredient,
  moveIngredient
} from './ConstructorIngredientSlice';
import { TConstructorIngredient } from '../../utils/types';

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
  totalPrice: 0
};

const testIngredient: TConstructorIngredient = {
  _id: '1',
  name: 'Test Ingredient',
  type: 'main',
  proteins: 10,
  fat: 5,
  carbohydrates: 20,
  calories: 100,
  price: 100,
  image: 'test-image.png',
  image_large: 'test-image-large.png',
  image_mobile: 'test-image-mobile.png',
  id: '1'
};

const testIngedients: TConstructorIngredient[] = [
  {
    _id: '1',
    name: 'Test Ingredient 1',
    type: 'main',
    proteins: 10,
    fat: 5,
    carbohydrates: 20,
    calories: 100,
    price: 100,
    image: 'test-image.png',
    image_large: 'test-image-large.png',
    image_mobile: 'test-image-mobile.png',
    id: '1'
  },
  {
    _id: '2',
    name: 'Test Ingredient 2',
    type: 'sauce',
    proteins: 5,
    fat: 2,
    carbohydrates: 10,
    calories: 50,
    price: 50,
    image: 'test-image2.png',
    image_large: 'test-image-large2.png',
    image_mobile: 'test-image-mobile2.png',
    id: '2'
  }
];

test('Проверяю обработку экшена добавления ингредиента;', () => {
  //добавляем ингридиент
  const newState = constructorIngredientSlice.reducer(
    initialState,
    addIngredient(testIngredient)
  );

  //проверяем, что ингредиент добавился в массив
  expect(newState.ingredients).toContain(testIngredient);

  //проверяем, что общая цена обновилась
  expect(newState.totalPrice).toBe(testIngredient.price);
});

test('Проверяю обработку экшена удаления ингредиента', () => {
  //добавляем ингридиенты
  let state = constructorIngredientSlice.reducer(
    initialState,
    addIngredient(testIngedients[0])
  );
  state = constructorIngredientSlice.reducer(
    state,
    addIngredient(testIngedients[1])
  );

  expect(state.ingredients).toHaveLength(2);

  //удаляем первый ингредиент
  state = constructorIngredientSlice.reducer(
    state,
    removeIngredient(testIngedients[0].id)
  );

  //проверяем, что первый ингредиент удалился
  expect(state.ingredients).not.toContain(testIngedients[0]);
  expect(state.ingredients).toHaveLength(1);

  //проверяем, что общая цена обновилась
  expect(state.totalPrice).toBe(testIngedients[1].price);
});

test('Проверяю обработку экшена изменения порядка ингредиентов в начинке', () => {
  let state = constructorIngredientSlice.reducer(
    initialState,
    addIngredient(testIngedients[0])
  );
  state = constructorIngredientSlice.reducer(
    state,
    addIngredient(testIngedients[1])
  );

  expect(state.ingredients).toHaveLength(2);

  //меняем порядок ингредиентов
  state = constructorIngredientSlice.reducer(
    state,
    moveIngredient({ fromIndex: 0, toIndex: 1 })
  );

  //проверяем, что порядок изменился
  expect(state.ingredients[0]).toBe(testIngedients[1]);
  expect(state.ingredients[1]).toBe(testIngedients[0]);
});
