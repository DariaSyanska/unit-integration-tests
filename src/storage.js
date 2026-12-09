// src/storage.js
// Збереження списку завдань у сховищі (у браузері — localStorage).
// Сховище передається параметром, тому його легко замінити mock-об'єктом (TC-022).

const KEY = 'todos-react';

function saveTodos(storage, todos) {
  storage.setItem(KEY, JSON.stringify(todos));
}

function loadTodos(storage) {
  const raw = storage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    return []; // пошкоджені дані → порожній список
  }
}

module.exports = { KEY, saveTodos, loadTodos };
