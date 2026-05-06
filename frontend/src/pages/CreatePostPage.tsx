import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../api/post'
import { useAuth } from '../context/AuthContext'
import styles from './CreatePostPage.module.css'

export default function CreatePostPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!image || !user) return
    setError('')
    setLoading(true)
    try {
      await createPost(image, caption)
      navigate('/')
    } catch (err: any) {
      setError(err.response?.data?.message || '업로드에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>새 게시물</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.imageLabel}>
            {preview
              ? <img src={preview} alt="preview" className={styles.preview} />
              : <div className={styles.placeholder}>사진을 선택하세요</div>
            }
            <input type="file" accept="image/*" onChange={handleImageChange} hidden required />
          </label>
          <textarea
            className={styles.caption}
            placeholder="문구를 입력하세요..."
            value={caption}
            onChange={e => setCaption(e.target.value)}
            rows={4}
          />
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.buttons}>
            <button type="button" className={styles.cancelBtn} onClick={() => navigate('/')}>
              취소
            </button>
            <button type="submit" className={styles.submitBtn} disabled={!image || loading}>
              {loading ? '업로드 중...' : '공유하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
