import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProfile, updateProfile, toggleFollow, type Profile } from '../api/user'
import { getUserPosts } from '../api/post'
import { getOrCreateConversation } from '../api/message'
import { useAuth } from '../context/AuthContext'
import { getImageUrl } from '../utils/url'
import type { Post } from '../types/post'
import styles from './ProfilePage.module.css'

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>()
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const [profile, setProfile] = useState<Profile | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  const [editing, setEditing] = useState(false)
  const [bioInput, setBioInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [followLoading, setFollowLoading] = useState(false)

  const isOwn = user?.username === username

  useEffect(() => {
    if (!username) return
    setLoading(true)
    Promise.all([getProfile(username), getProfile(username).then(p => getUserPosts(p.id))])
      .then(([profileData, postsData]) => {
        setProfile(profileData)
        setPosts(postsData)
        setBioInput(profileData.bio ?? '')
      })
      .finally(() => setLoading(false))
  }, [username])

  const handleFollow = async () => {
    if (!user || !profile) return
    setFollowLoading(true)
    try {
      const result = await toggleFollow(profile.id)
      setProfile(prev => prev ? { ...prev, followerCount: result.followerCount, following: result.following } : prev)
    } finally {
      setFollowLoading(false)
    }
  }

  const handleSave = async () => {
    if (!user || !profile) return
    setSaving(true)
    try {
      const updated = await updateProfile(bioInput)
      setProfile(updated)
      setUser({ ...user, bio: updated.bio })
      setEditing(false)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className={styles.loading}>로딩 중...</div>
  if (!profile) return <div className={styles.loading}>유저를 찾을 수 없습니다.</div>

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>←</button>
        <span className={styles.topUsername}>{profile.username}</span>
        <div />
      </header>

      <div className={styles.profileSection}>
        <div className={styles.avatarLarge}>
          {profile.profileImage
            ? <img src={getImageUrl(profile.profileImage)} alt={profile.username} />
            : profile.username[0].toUpperCase()
          }
        </div>

        <div className={styles.profileInfo}>
          <div className={styles.usernameRow}>
            <h2 className={styles.username}>{profile.username}</h2>
            {isOwn && !editing && (
              <button className={styles.editBtn} onClick={() => setEditing(true)}>
                프로필 편집
              </button>
            )}
            {!isOwn && (
              <>
                <button
                  className={profile.following ? styles.unfollowBtn : styles.followBtn}
                  onClick={handleFollow}
                  disabled={followLoading}
                >
                  {profile.following ? '팔로잉' : '팔로우'}
                </button>
                <button
                  className={styles.messageBtn}
                  onClick={async () => {
                    if (!user) return
                    const conv = await getOrCreateConversation(profile.id)
                    navigate(`/messages/${conv.id}`)
                  }}
                >
                  메시지
                </button>
              </>
            )}
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>{profile.postCount}</span>
              <span className={styles.statLabel}>게시물</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>{profile.followerCount}</span>
              <span className={styles.statLabel}>팔로워</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>{profile.followingCount}</span>
              <span className={styles.statLabel}>팔로잉</span>
            </div>
          </div>

          {editing ? (
            <div className={styles.editForm}>
              <textarea
                className={styles.bioInput}
                value={bioInput}
                onChange={e => setBioInput(e.target.value)}
                placeholder="소개를 입력하세요"
                maxLength={150}
                rows={3}
              />
              <div className={styles.editActions}>
                <button className={styles.cancelBtn} onClick={() => { setEditing(false); setBioInput(profile.bio ?? '') }}>
                  취소
                </button>
                <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
                  {saving ? '저장 중...' : '저장'}
                </button>
              </div>
            </div>
          ) : (
            profile.bio && <p className={styles.bio}>{profile.bio}</p>
          )}
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.grid}>
        {posts.length === 0 && (
          <p className={styles.empty}>게시물이 없습니다.</p>
        )}
        {posts.map(post => (
          <div key={post.id} className={styles.gridItem}>
            <img src={getImageUrl(post.imageUrl)} alt="post" className={styles.gridImage} />
            <div className={styles.gridOverlay}>
              <span>♥ {post.likeCount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
