// tests/todos.integration.test.js — ІНТЕГРАЦІЙНІ тести (взаємодія кількох модулів)
const { addTodo, toggleTodo, countActive, filterTodos, clearCompleted, formatCounter } = require('../src/todos');
const { KEY, saveTodos, loadTodos } = require('../src/storage');

describe('todos: інтеграційні тести', () => {
  test('IT-1: повний сценарій — додати → виконати → фільтр → лічильник → Clear completed', () => {
    let todos = [];
    todos = addTodo(todos, 'Купити молоко');
    todos = addTodo(todos, 'Вивчити Jest');
    todos = addTodo(todos, 'Здати лабу');
    expect(formatCounter(countActive(todos))).toBe('3 items left!');

    todos = toggleTodo(todos, 2); // позначаємо друге завдання виконаним
    expect(formatCounter(countActive(todos))).toBe('2 items left!');
    expect(filterTodos(todos, 'completed').map((t) => t.title)).toEqual(['Вивчити Jest']);

    todos = clearCompleted(todos);
    expect(todos).toHaveLength(2);
    expect(filterTodos(todos, 'completed')).toHaveLength(0);
    expect(formatCounter(countActive(todos))).toBe('2 items left!');

    todos = clearCompleted(toggleTodo(toggleTodo(todos, 1), 3));
    expect(todos).toEqual([]);
  });

  test('IT-2: збереження і відновлення списку через mock-сховище (аналог TC-022)', () => {
    // Mock-об'єкт замість localStorage: дані зберігаємо у змінній store
    let store = {};
    const mockStorage = {
      setItem: jest.fn((key, value) => { store[key] = value; }),
      getItem: jest.fn((key) => (key in store ? store[key] : null))
    };

    let todos = addTodo([], 'Купити молоко');
    todos = addTodo(todos, 'Вивчити Jest');
    todos = toggleTodo(todos, 2);

    saveTodos(mockStorage, todos);
    expect(mockStorage.setItem).toHaveBeenCalledTimes(1);
    expect(mockStorage.setItem.mock.calls[0][0]).toBe(KEY);

    // «Перезавантаження сторінки»: список читається зі сховища
    const restored = loadTodos(mockStorage);
    expect(mockStorage.getItem).toHaveBeenCalledWith(KEY);
    expect(restored).toEqual(todos);
    expect(restored[1].completed).toBe(true); // статус «виконано» збережено

    // Порожнє або пошкоджене сховище → порожній список
    expect(loadTodos({ getItem: () => null })).toEqual([]);
    expect(loadTodos({ getItem: () => '{broken json' })).toEqual([]);
  });
});
