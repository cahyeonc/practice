import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { toggleLike, getLikeStatus } from '../../api/like'
import { getComments, createComment, deleteComment } from '../../api/comment'
import { deletePost } from '../../api/post'
import { getImageUrl } from '../../utils/url'
import type { Post } from '../../types/post'
import type { Comment } from '../../types/comment'
import styles from './PostCard.module.css'

interface Props {
  post: Post
  onDelete?: (postId: number) => void
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return '방금 전'
  if (m < 60) return `${m}분 전`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}시간 전`
  return `${Math.floor(h / 24)}일 전`
}

export default function PostCard({ post, onDelete }: Props) {
  const { user } = useAuth()
  const [likeCount, setLikeCount] = useState(post.likeCount)
  const [liked, setLiked] = useState(false)
  const [comments, setComments] = useState<Comment[]>([])
  const [commentText, setCommentText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (user) {
      getLikeStatus(post.id).then(s => {
        setLikeCount(s.likeCount)
        setLiked(s.liked)
      })
    }
    getComments(post.id).then(setComments)
  }, [post.id, user])

  const handleLike = async () => {
    if (!user) return
    const status = await toggleLike(post.id)
    setLikeCount(status.likeCount)
    setLiked(status.liked)
  }

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !commentText.trim()) return
    setSubmitting(true)
    try {
      const newComment = await createComment(post.id, commentText.trim())
      setComments(prev => [...prev, newComment])
      setCommentText('')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteComment = async (commentId: number) => {
    if (!user) return
    await deleteComment(commentId)
    setComments(prev => prev.filter(c => c.id !== commentId))
  }

  const handleDeletePost = async () => {
    if (!user || !confirm('게시물을 삭제하시겠습니까?')) return
    await deletePost(post.id)
    onDelete?.(post.id)
  }

  return (
    <article className={styles.card}>
      {/* 헤더 */}
      <div className={styles.header}>
        <div className={styles.avatar}>
          {post.profileImage
            ? <img src={getImageUrl(post.profileImage)} alt={post.username} />
            : post.username[0].toUpperCase()
          }
        </div>
        <div className={styles.headerInfo}>
          <Link to={`/profile/${post.username}`} className={styles.username}>{post.username}</Link>
          <span className={styles.timeAgo}>{timeAgo(post.createdAt)}</span>
        </div>
        {user?.id === post.userId && (
          <button className={styles.deleteBtn} onClick={handleDeletePost} title="삭제">···</button>
        )}
      </div>

      {/* 이미지 */}
      <img className={styles.image} src={getImageUrl(post.imageUrl)} alt="post" />

      {/* 액션 */}
      <div className={styles.actions}>
        <button className={`${styles.likeBtn} ${liked ? styles.liked : ''}`} onClick={handleLike}>
          {liked ? '♥' : '♡'}
        </button>
      </div>

      <div className={styles.likeCount}>좋아요 {likeCount}개</div>

      {/* 캡션 */}
      {post.caption && (
        <div className={styles.caption}>
          <span className={styles.username}>{post.username}</span>
          {post.caption}
        </div>
      )}

      {/* 댓글 */}
      <div className={styles.commentSection}>
        {comments.length > 0 && (
          <p className={styles.commentCount}>댓글 {comments.length}개</p>
        )}
        {comments.map(comment => (
          <div key={comment.id} className={styles.comment}>
            <div className={styles.commentBody}>
              <span className={styles.username}>{comment.username}</span>
              <span className={styles.commentText}>{comment.content}</span>
            </div>
            {user?.id === comment.userId && (
              <button
                className={styles.commentDeleteBtn}
                onClick={() => handleDeleteComment(comment.id)}
              >×</button>
            )}
          </div>
        ))}
      </div>

      {/* 댓글 입력 */}
      <form className={styles.commentForm} onSubmit={handleComment}>
        <input
          className={styles.commentInput}
          placeholder="댓글 달기..."
          value={commentText}
          onChange={e => setCommentText(e.target.value)}
        />
        <button
          type="submit"
          className={styles.commentSubmit}
          disabled={!commentText.trim() || submitting}
        >
          게시
        </button>
      </form>
    </article>
  )
}
