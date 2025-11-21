const API_URL = 'https://localhost:7153/api/ToDoLists';

export const fetchTodos = () => fetch(API_URL).then(res => res.json());

export const createTodo = (todo) =>
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  }).then(res => res.json());

// todoApi.js

export const updateTodo = (id, todo) =>
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  }).then(res => {
    if (res.ok) {
      // Check if the response has a body to parse
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return res.json();
      }
      // If no body or not JSON, just return the response
      return res;
    }
    // Handle non-successful responses
    throw new Error('Update failed');
  });
export const deleteTodo = (id) =>
  fetch(`${API_URL}/${id}`, { method: 'DELETE' });