import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getNotifications, markAllAsRead } from '../api/notification'
import { useAuth } from '../context/AuthContext'
import { getImageUrl } from '../utils/url'
import type { Notification } from '../types/notification'
import styles from './NotificationPage.module.css'

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return '방금 전'
  if (m < 60) return `${m}분 전`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}시간 전`
  return `${Math.floor(h / 24)}일 전`
}

function getMessage(n: Notification) {
  switch (n.type) {
    case 'LIKE': return '님이 회원님의 게시물을 좋아합니다.'
    case 'COMMENT': return '님이 댓글을 달았습니다.'
    case 'FOLLOW': return '님이 회원님을 팔로우하기 시작했습니다.'
    case 'MESSAGE': return '님이 메시지를 보냈습니다.'
  }
}

function getLink(n: Notification) {
  return n.type === 'MESSAGE' ? '/messages' : `/profile/${n.senderUsername}`
}

export default function NotificationPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    getNotifications()
      .then(setNotifications)
      .finally(() => setLoading(false))
  }, [user])

  const handleMarkAll = async () => {
    if (!user) return
    await markAllAsRead()
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>←</button>
        <span className={styles.title}>알림</span>
        {unreadCount > 0 && (
          <button className={styles.readAllBtn} onClick={handleMarkAll}>모두 읽음</button>
        )}
        {unreadCount === 0 && <div />}
      </header>

      <div className={styles.list}>
        {loading && <p className={styles.empty}>로딩 중...</p>}
        {!loading && notifications.length === 0 && (
          <p className={styles.empty}>알림이 없습니다.</p>
        )}
        {notifications.map(n => (
          <div key={n.id} className={`${styles.item} ${!n.read ? styles.unread : ''}`}>
            <Link to={getLink(n)} className={styles.avatar}>
              {n.senderProfileImage
                ? <img src={getImageUrl(n.senderProfileImage)} alt={n.senderUsername} />
                : n.senderUsername[0].toUpperCase()
              }
            </Link>
            <div className={styles.content}>
              <p className={styles.message}>
                <Link to={`/profile/${n.senderUsername}`} className={styles.sender}>
                  {n.senderUsername}
                </Link>
                {getMessage(n)}
              </p>

              <span className={styles.time}>{timeAgo(n.createdAt)}</span>
            </div>
            {n.postImageUrl && (
              <img
                src={getImageUrl(n.postImageUrl)}
                alt="post"
                className={styles.postThumb}
              />
            )}
            {!n.read && <div className={styles.dot} />}
          </div>
        ))}
      </div>
    </div>
  )
}
