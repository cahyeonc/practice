import api from './axios'
import type { Conversation, Message } from '../types/message'

interface ApiResponse<T> { success: boolean; data: T }

export const getConversations = async (): Promise<Conversation[]> => {
  const { data } = await api.get<ApiResponse<Conversation[]>>('/messages/conversations')
  return data.data
}

export const getOrCreateConversation = async (otherId: number): Promise<Conversation> => {
  const { data } = await api.post<ApiResponse<Conversation>>(`/messages/conversations?otherId=${otherId}`)
  return data.data
}

export const getMessages = async (conversationId: number): Promise<Message[]> => {
  const { data } = await api.get<ApiResponse<Message[]>>(`/messages/conversations/${conversationId}`)
  return data.data
}
