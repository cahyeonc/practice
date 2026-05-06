import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMessages } from '../api/message'
import { useAuth } from '../context/AuthContext'
import { useChat } from '../hooks/useChat'
import type { Message } from '../types/message'
import styles from './ChatPage.module.css'

function formatTime(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
}

export default function ChatPage() {
  const { conversationId } = useParams<{ conversationId: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const id = Number(conversationId)

  const { sendMessage } = useChat(id, (newMsg) => {
    setMessages(prev => [...prev, newMsg])
  })

  useEffect(() => {
    if (!user) return
    getMessages(id).then(setMessages)
  }, [id, user])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !input.trim()) return
    sendMessage(input.trim())
    setInput('')
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate('/messages')}>←</button>
        <span className={styles.title}>
          {messages[0]?.senderId === user?.id
            ? messages.find(m => m.senderId !== user?.id)?.senderUsername ?? '대화'
            : messages[0]?.senderUsername ?? '대화'
          }
        </span>
        <div />
      </header>

      <div className={styles.messages}>
        {messages.map((msg, i) => {
          const isMine = msg.senderId === user?.id
          const showTime = i === messages.length - 1 ||
            messages[i + 1]?.senderId !== msg.senderId
          return (
            <div key={msg.id} className={`${styles.row} ${isMine ? styles.mine : styles.theirs}`}>
              <div className={styles.bubble}>
                {msg.content}
              </div>
              {showTime && (
                <span className={styles.time}>{formatTime(msg.createdAt)}</span>
              )}
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <form className={styles.inputBar} onSubmit={handleSend}>
        <input
          className={styles.input}
          placeholder="메시지 입력..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className={styles.sendBtn} disabled={!input.trim()}>
          전송
        </button>
      </form>
    </div>
  )
}
