import mockIngredients from '../fixtures/ingredients.json';
import orderIngredients from '../fixtures/orderingredients.json';

// Функция для мока аутентифицированного пользователя
const mockAuthenticatedUser = () => {
  cy.intercept('GET', '**/api/auth/user', {
    statusCode: 200,
    body: { success: true, user: { email: 'mike2@mike.ru', name: 'Mike1' } }
  }).as('getUserStub');
};

// Функция для мока ответа на создание заказа
const mockOrderResponse = () => {
  cy.intercept('POST', '**/api/orders', {
    statusCode: 200,
    body: {
      success: true,
      name: 'Фалленианский люминесцентный бессмертный краторный бургер',
      order: {
        ingredients: orderIngredients,
        _id: '6999f635a64177001b32cc9b',
        owner: {
          name: 'Mike1',
          email: 'mike2@mike.ru',
          createdAt: '2026-02-04T10:29:23.771Z',
          updatedAt: '2026-02-05T21:30:04.776Z'
        },
        status: 'done',
        name: 'Фалленианский люминесцентный бессмертный краторный бургер',
        createdAt: '2026-02-21T18:15:17.764Z',
        updatedAt: '2026-02-21T18:15:18.066Z',
        number: 101369,
        price: 5709
      }
    }
  }).as('postOrderStub');
};

describe('проверяем работу страницы конструктора', function () {
  beforeEach(() => {
    cy.setCookie('accessToken', 'mock-access-token-for-test');
    window.localStorage.setItem('refreshToken', 'mock-refresh-token-for-test');

    // Перехватываем запрос и подставляем моковые данные
    cy.intercept('GET', '**/api/ingredients', {
      statusCode: 200,
      body: { data: mockIngredients, success: true }
    }).as('getIngredientsStub');

    cy.visit('http://localhost:4000/');

    // Сбрасываем стор
    cy.window().then((win) => {
      if (
        win &&
        (win as any).store &&
        typeof (win as any).store.dispatch === 'function'
      ) {
        (win as any).store.dispatch({ type: 'RESET_APP' });
      }
    });
    cy.wait('@getIngredientsStub');
  });

  afterEach(() => {
    cy.clearCookie('accessToken');
    cy.clearCookies();
    window.localStorage.removeItem('refreshToken');
    window.localStorage.clear();
  });

  it('должен отображать список ингредиентов из мока', () => {
    // Проверяем, что данные отрисовались на странице
    cy.contains('Краторная булка N-200i').should('be.visible');
  });

  it('Протестировано добавление ингредиента из списка в конструктор.', () => {
    cy.contains('Краторная булка N-200i').closest('li').find('button').click();

    cy.contains('Мясо бессмертных моллюсков Protostomia')
      .closest('li')
      .find('button')
      .click();

    cy.get('.mr-2').should('contain', 'Мясо бессмертных моллюсков Protostomia');
    cy.get('.mb-4').should('contain', 'Краторная булка N-200i');
  });

  it('Тест открытия и закрытия по клику на кнопку, модального окна ингредиента', () => {
    cy.contains('Краторная булка N-200i').click();

    cy.get('#modals').should('contain', 'Краторная булка N-200i');

    cy.get('#modals').find('button').click();
    cy.get('#modals').should('be.empty');
  });

  it('Тест открытия и закрытия по оверлею, модального окна ингредиента', () => {
    cy.contains('Краторная булка N-200i').click();

    cy.get('#modals').should('contain', 'Краторная булка N-200i');
    cy.get('#modals').children().last().click({ force: true });
    cy.get('#modals').should('be.empty');
  });

  it('Тест проверки подставляются ли моковые токены авторизации', () => {
    mockAuthenticatedUser();
    mockOrderResponse();
    cy.wait('@getUserStub');

    cy.get('header').should('contain', 'Mike1');

    cy.contains('Краторная булка N-200i').closest('li').find('button').click();
    cy.contains('Филе Люминесцентного тетраодонтимформа')
      .closest('li')
      .find('button')
      .click();
    cy.contains('Мясо бессмертных моллюсков Protostomia')
      .closest('li')
      .find('button')
      .click();
    cy.contains('Плоды Фалленианского дерева')
      .closest('li')
      .find('button')
      .click();

    cy.get('.mr-4').should('contain', '5709');

    cy.contains('button', 'Оформить заказ').click();

    cy.get('#modals').should('contain', '101369');

    cy.get('#modals').find('button').click();
    cy.get('#modals').should('be.empty');

    cy.get('section').should('contain', 'Выберите булки');
  });
});
