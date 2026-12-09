// src/todos.js
// Бізнес-логіка застосунку TodoMVC (об'єкт тестування з лабораторних №3–4).
// Список завдань — масив об'єктів { id, title, completed }.
// Усі функції «чисті»: не змінюють вхідний масив, а повертають новий.

const FILTERS = ['all', 'active', 'completed'];

/**
 * Додає нове завдання. Назва обрізається (trim);
 * порожня назва або лише пробіли — завдання не додається (TC-008, TC-009).
 */
function addTodo(todos, title) {
  const clean = typeof title === 'string' ? title.trim() : '';
  if (clean === '') {
    return todos;
  }
  const nextId = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  return [...todos, { id: nextId, title: clean, completed: false }];
}

/** Перемикає статус завдання «виконано / активне» (TC-011, TC-012). */
function toggleTodo(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
}

/** Кількість активних завдань для лічильника «N items left» (TC-013). */
function countActive(todos) {
  return todos.filter((t) => !t.completed).length;
}

/** Фільтр списку: all / active / completed (TC-014, TC-015). */
function filterTodos(todos, filter = 'all') {
  if (!FILTERS.includes(filter)) {
    throw new Error(`Unknown filter: ${filter}`);
  }
  if (filter === 'active') return todos.filter((t) => !t.completed);
  if (filter === 'completed') return todos.filter((t) => t.completed);
  return todos;
}

/** Кнопка «Clear completed»: видаляє всі виконані завдання (TC-016). */
function clearCompleted(todos) {
  return todos.filter((t) => !t.completed);
}

/** Текст лічильника у футері: «1 item left!» / «3 items left!». */
function formatCounter(count) {
  return `${count} ${count === 1 ? 'item' : 'items'} left!`;
}

module.exports = {
  addTodo,
  toggleTodo,
  countActive,
  filterTodos,
  clearCompleted,
  formatCounter
};
