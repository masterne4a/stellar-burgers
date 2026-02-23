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

const testBunIngredient: TConstructorIngredient[] = [
  {
    _id: '4',
    name: 'Test Bun',
    type: 'bun',
    proteins: 20,
    fat: 10,
    carbohydrates: 40,
    calories: 200,
    price: 200,
    image: 'test-bun-image.png',
    image_large: 'test-bun-image-large.png',
    image_mobile: 'test-bun-image-mobile.png',
    id: '4'
  },
  {
    _id: '5',
    name: 'Test Bun 2',
    type: 'bun',
    proteins: 25,
    fat: 15,
    carbohydrates: 50,
    calories: 250,
    price: 250,
    image: 'test-bun-image2.png',
    image_large: 'test-bun-image-large2.png',
    image_mobile: 'test-bun-image-mobile2.png',
    id: '5'
  }
];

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

test('Проверяю обработку экшена добавления булки', () => {
  //добавляем булку
  const newState = constructorIngredientSlice.reducer(
    initialState,
    addIngredient(testBunIngredient[0])
  );

  //проверяем, что булка добавилась в конструктор
  expect(newState.bun).toBe(testBunIngredient[0]);

  //проверяем, что общая цена обновилась (булка считается дважды)
  expect(newState.totalPrice).toBe(testBunIngredient[0].price * 2);

  //добавляем другую булку
  const updatedState = constructorIngredientSlice.reducer(
    newState,
    addIngredient(testBunIngredient[1])
  );

  //проверяем, что булка обновилась на новую
  expect(updatedState.bun).toBe(testBunIngredient[1]);

  //проверяем, что общая цена обновилась (новая булка считается дважды)
  expect(updatedState.totalPrice).toBe(testBunIngredient[1].price * 2);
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
