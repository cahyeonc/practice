import api from './axios'
import type { LoginRequest, RegisterRequest, User } from '../types/auth'

interface ApiResponse<T> {
  success: boolean
  data: T
  message: string | null
}

export const register = async (body: RegisterRequest): Promise<User> => {
  const { data } = await api.post<ApiResponse<User>>('/auth/register', body)
  return data.data
}

export const login = async (body: LoginRequest): Promise<User> => {
  const { data } = await api.post<ApiResponse<User>>('/auth/login', body)
  return data.data
}

export const logout = async (): Promise<void> => {
  const refreshToken = localStorage.getItem('refreshToken')
  if (refreshToken) {
    await api.post('/auth/logout', { refreshToken }).catch(() => {})
  }
}
