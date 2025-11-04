import axios from 'axios';
import { Task, TaskForm } from './types';

const api = axios.create({ baseURL: 'http://localhost:3001', withCredentials: true });

export const getUserTasks = (userId: number) => api.get<Task[]>(`/tasks/user/${userId}`).then(res => res.data);
export const createTask = (data: TaskForm & { userId: number }) => api.post<Task>('/tasks', data).then(res => res.data);
export const updateTask = (taskId: number, data: TaskForm) => api.patch<Task>(`/tasks/${taskId}`, data).then(res => res.data);
export const deleteTask = (taskId: number) => api.delete(`/tasks/${taskId}`).then(res => res.data);
export const toggleTaskCompleted = (taskId: number, completed: boolean) => api.patch<Task>(`/tasks/${taskId}`, { completed }).then(res => res.data);
