// tests/todos.unit.test.js — МОДУЛЬНІ тести (кожна функція перевіряється окремо)
const { addTodo, countActive, filterTodos } = require('../src/todos');

describe('todos: модульні тести', () => {
  const sample = [
    { id: 1, title: 'Купити молоко', completed: false },
    { id: 2, title: 'Вивчити Jest', completed: true },
    { id: 3, title: 'Здати лабу', completed: false }
  ];

  test('UT-1: addTodo додає завдання з обрізанням пробілів і ігнорує порожню назву', () => {
    let list = addTodo([], '  Купити молоко  ');
    expect(list).toHaveLength(1);
    expect(list[0]).toEqual({ id: 1, title: 'Купити молоко', completed: false });

    expect(addTodo(list, '')).toHaveLength(1);       // порожня назва (TC-008)
    expect(addTodo(list, '     ')).toHaveLength(1);  // лише пробіли (TC-009)
  });

  test('UT-2: countActive рахує лише невиконані завдання', () => {
    expect(countActive(sample)).toBe(2);
    expect(countActive([])).toBe(0);
  });

  test('UT-3: filterTodos повертає завдання за фільтром і відхиляє невідомий фільтр', () => {
    expect(filterTodos(sample, 'all')).toHaveLength(3);
    expect(filterTodos(sample, 'active').map((t) => t.id)).toEqual([1, 3]);
    expect(filterTodos(sample, 'completed').map((t) => t.id)).toEqual([2]);
    expect(() => filterTodos(sample, 'unknown')).toThrow('Unknown filter');
  });
});
