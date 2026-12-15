import api from './api'
import type { AuthResponse, User } from '../types/auth.types'
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

export const login = async (
  credentials: LoginCredentials,
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    '/auth/login',
    credentials,
  )

  localStorage.setItem('access_token', response.data.access_token)

  return response.data
}

export const register = async (
  userData: RegisterData,
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    '/auth/register',
    userData,
  )

  return response.data
}

export const logout = (): void => {
  localStorage.removeItem('access_token')
}

export const getProfile = async (): Promise<User> => {
  const response = await api.get<User>('/auth/profile')

  return response.data
}