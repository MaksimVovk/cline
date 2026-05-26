import axios from 'axios';
import type { Todo } from '../types/todo';

const API_BASE_URL = 'http://localhost:3020/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoApi = {
  getAllTodos(): Promise<Todo[]> {
    return api.get<Todo[]>('/todos').then((response) => response.data);
  },

  createTodo(title: string, due_date: string): Promise<Todo> {
    return api
      .post<Todo>('/todos', { title, due_date })
      .then((response) => response.data);
  },

  toggleTodoStatus(id: number): Promise<Todo> {
    return api
      .patch<Todo>(`/todos/${id}/toggle`)
      .then((response) => response.data);
  },

  deleteTodo(id: number): Promise<void> {
    return api.delete(`/todos/${id}`).then(() => {});
  },
};