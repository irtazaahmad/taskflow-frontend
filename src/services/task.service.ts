import api from './api'
import type {
  Task,
  CreateTaskData,
  UpdateTaskData,
} from '../types/task.types'

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>('/tasks')
  return response.data
}

export const createTask = async (
  taskData: CreateTaskData,
): Promise<Task> => {
  const response = await api.post<Task>('/tasks', taskData)
  return response.data
}

export const updateTask = async (
  id: string,
  taskData: UpdateTaskData,
): Promise<Task> => {
  const response = await api.patch<Task>(`/tasks/${id}`, taskData)
  return response.data
}

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`)
}