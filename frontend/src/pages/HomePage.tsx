import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../api/post'
import { getUnreadCount } from '../api/notification'
import { logout as logoutApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import PostCard from '../components/post/PostCard'
import type { Post } from '../types/post'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { user, logout } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    getAllPosts()
      .then(setPosts)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!user) return
    getUnreadCount().then(setUnreadCount)
    const interval = setInterval(() => {
      getUnreadCount().then(setUnreadCount)
    }, 30000)
    return () => clearInterval(interval)
  }, [user])

  const handleDelete = (postId: number) => {
    setPosts(prev => prev.filter(p => p.id !== postId))
  }

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className={styles.logo}>Instagram</span>
        <div className={styles.nav}>
          <Link to="/create" className={styles.navBtn}>+ 게시물</Link>
          <Link to="/messages" className={styles.iconBtn}>DM</Link>
          <Link to="/notifications" className={styles.iconBtn}>
            알림
            {unreadCount > 0 && (
              <span className={styles.badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>
            )}
          </Link>
          <Link to={`/profile/${user?.username}`} className={styles.navBtn}>{user?.username}</Link>
          <span className={styles.navBtn} onClick={() => logoutApi().then(logout)} style={{ cursor: 'pointer' }}>로그아웃</span>
        </div>
      </header>

      <main className={styles.feed}>
        {loading && <p>로딩 중...</p>}
        {!loading && posts.length === 0 && <p>아직 게시물이 없습니다.</p>}
        {posts.map(post => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </main>
    </div>
  )
}
