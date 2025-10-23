// src/utils/MainApi.ts
import axios from 'axios';
import type { AxiosInstance } from 'axios'; 
import type { User, Todo, CreateTodoRequest, UpdateTodoRequest, AuthResponse } from '../types/index';

class ApiMain {
  private readonly client: AxiosInstance;

  constructor(baseUrl: string) { 
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('jwt');
      if (token && !config.url?.includes('/signin') && !config.url?.includes('/signup')) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Обрабатываем ошибки глобально через interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          throw new Error(error.response.data.message || `Ошибка ${error.response.status}`);
        } else if (error.request) {
          throw new Error('Сервер не отвечает');
        } else {
          throw new Error(error.message);
        }
      }
    );
  }

  // Публичные методы
  async registration(email: string, password: string, username?: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/signup', { email, password, name: username });
    return response.data;
  }

  async authorization(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/signin', { email, password });
    return response.data;
  }

  // Приватные методы
  async getUser(): Promise<User> {
    const response = await this.client.get<User>('/users/me');
    return response.data;
  }

  async getTodos(): Promise<Todo[]> {
    const response = await this.client.get<Todo[]>('/todos');
    return response.data;
  }

  async createTodo(data: CreateTodoRequest): Promise<Todo> {
    const response = await this.client.post<Todo>('/todos', data);
    return response.data;
  }

  async updateTodo(todoId: string, data: UpdateTodoRequest): Promise<Todo> {
    const response = await this.client.put<Todo>(`/todos/${todoId}`, data);
    return response.data;
  }

  async deleteTodo(todoId: string): Promise<void> {
    await this.client.delete(`/todos/${todoId}`);
  }
}

// Создание экземпляра API
const apiMain = new ApiMain(
  import.meta.env.VITE_API_URL || 'http://localhost:3000' // ← для Vite
);

export default apiMain;