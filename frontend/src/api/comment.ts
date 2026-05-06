import api from './axios'
import type { Comment } from '../types/comment'

interface ApiResponse<T> {
  success: boolean
  data: T
}

export const getComments = async (postId: number): Promise<Comment[]> => {
  const { data } = await api.get<ApiResponse<Comment[]>>(`/posts/${postId}/comments`)
  return data.data
}

export const createComment = async (postId: number, content: string): Promise<Comment> => {
  const { data } = await api.post<ApiResponse<Comment>>(`/posts/${postId}/comments`, { content })
  return data.data
}

export const deleteComment = async (commentId: number): Promise<void> => {
  await api.delete(`/comments/${commentId}`)
}
