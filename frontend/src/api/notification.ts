import api from './axios'
import type { Notification } from '../types/notification'

interface ApiResponse<T> {
  success: boolean
  data: T
}

export const getNotifications = async (): Promise<Notification[]> => {
  const { data } = await api.get<ApiResponse<Notification[]>>('/notifications')
  return data.data
}

export const getUnreadCount = async (): Promise<number> => {
  const { data } = await api.get<ApiResponse<number>>('/notifications/unread-count')
  return data.data
}

export const markAsRead = async (notificationId: number): Promise<void> => {
  await api.put(`/notifications/${notificationId}/read`)
}

export const markAllAsRead = async (): Promise<void> => {
  await api.put('/notifications/read-all')
}
