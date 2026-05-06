export interface Post {
  id: number
  userId: number
  username: string
  profileImage?: string
  imageUrl: string
  caption?: string
  createdAt: string
  likeCount: number
  commentCount: number
}
