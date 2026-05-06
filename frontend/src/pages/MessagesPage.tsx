import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getConversations } from '../api/message'
import { useAuth } from '../context/AuthContext'
import { getImageUrl } from '../utils/url'
import type { Conversation } from '../types/message'
import styles from './MessagesPage.module.css'

function timeAgo(dateStr?: string) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return '방금'
  if (m < 60) return `${m}분`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}시간`
  return `${Math.floor(h / 24)}일`
}

export default function MessagesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    getConversations()
      .then(setConversations)
      .finally(() => setLoading(false))
  }, [user])

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>←</button>
        <span className={styles.title}>메시지</span>
        <div />
      </header>

      <div className={styles.list}>
        {loading && <p className={styles.empty}>로딩 중...</p>}
        {!loading && conversations.length === 0 && (
          <p className={styles.empty}>메시지가 없습니다.</p>
        )}
        {conversations.map(conv => (
          <div
            key={conv.id}
            className={styles.item}
            onClick={() => navigate(`/messages/${conv.id}`)}
          >
            <div className={styles.avatar}>
              {conv.otherProfileImage
                ? <img src={getImageUrl(conv.otherProfileImage)} alt={conv.otherUsername} />
                : conv.otherUsername[0].toUpperCase()
              }
            </div>
            <div className={styles.info}>
              <div className={styles.nameRow}>
                <span className={styles.name}>{conv.otherUsername}</span>
                <span className={styles.time}>{timeAgo(conv.lastMessageAt)}</span>
              </div>
              <p className={`${styles.lastMsg} ${conv.unreadCount > 0 ? styles.unread : ''}`}>
                {conv.lastMessage ?? '대화를 시작해보세요'}
              </p>
            </div>
            {conv.unreadCount > 0 && (
              <span className={styles.badge}>{conv.unreadCount}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
