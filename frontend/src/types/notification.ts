export type NotificationType = 'LIKE' | 'COMMENT' | 'FOLLOW' | 'MESSAGE'

export interface Notification {
  id: number
  senderId: number
  senderUsername: string
  senderProfileImage?: string
  type: NotificationType
  postId?: number
  postImageUrl?: string
  read: boolean
  createdAt: string
}
