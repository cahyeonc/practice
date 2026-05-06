import api from './axios'

interface ApiResponse<T> {
  success: boolean
  data: T
}

export interface Profile {
  id: number
  username: string
  profileImage?: string
  bio?: string
  postCount: number
  followerCount: number
  followingCount: number
  following: boolean
}

export const getProfile = async (username: string): Promise<Profile> => {
  const { data } = await api.get<ApiResponse<Profile>>(`/users/${username}`)
  return data.data
}

export const toggleFollow = async (targetUserId: number) => {
  const { data } = await api.post<ApiResponse<{ followerCount: number; following: boolean }>>(
    `/users/${targetUserId}/follow/toggle`
  )
  return data.data
}

export const updateProfile = async (bio: string): Promise<Profile> => {
  const { data } = await api.put<ApiResponse<Profile>>('/users/me/profile', { bio })
  return data.data
}
