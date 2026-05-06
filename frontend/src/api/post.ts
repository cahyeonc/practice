import api from './axios'
import type { Post } from '../types/post'

interface ApiResponse<T> {
  success: boolean
  data: T
  message: string | null
}

export const createPost = async (image: File, caption?: string): Promise<Post> => {
  const formData = new FormData()
  formData.append('image', image)
  if (caption) formData.append('caption', caption)

  const { data } = await api.post<ApiResponse<Post>>('/posts', formData)
  return data.data
}

export const getAllPosts = async (): Promise<Post[]> => {
  const { data } = await api.get<ApiResponse<Post[]>>('/posts')
  return data.data
}

export const getUserPosts = async (userId: number): Promise<Post[]> => {
  const { data } = await api.get<ApiResponse<Post[]>>(`/posts/user/${userId}`)
  return data.data
}

export const deletePost = async (postId: number): Promise<void> => {
  await api.delete(`/posts/${postId}`)
}
