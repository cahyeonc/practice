import api from './axios'

interface LikeStatus {
  likeCount: number
  liked: boolean
}

interface ApiResponse<T> {
  success: boolean
  data: T
}

export const toggleLike = async (postId: number): Promise<LikeStatus> => {
  const { data } = await api.post<ApiResponse<LikeStatus>>(`/posts/${postId}/likes/toggle`)
  return data.data
}

export const getLikeStatus = async (postId: number): Promise<LikeStatus> => {
  const { data } = await api.get<ApiResponse<LikeStatus>>(`/posts/${postId}/likes/status`)
  return data.data
}
