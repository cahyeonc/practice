export interface Conversation {
  id: number
  otherUserId: number
  otherUsername: string
  otherProfileImage?: string
  lastMessage?: string
  lastMessageAt?: string
  unreadCount: number
}

export interface Message {
  id: number
  conversationId: number
  senderId: number
  senderUsername: string
  content: string
  read: boolean
  createdAt: string
}
