import { useEffect, useRef } from 'react'
import { Client } from '@stomp/stompjs'
import type { Message } from '../types/message'

export function useChat(conversationId: number, onMessage: (msg: Message) => void) {
  const clientRef = useRef<Client | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')

    const client = new Client({
      brokerURL: 'ws://localhost:8080/ws',
      reconnectDelay: 5000,
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      onConnect: () => {
        client.subscribe(`/topic/conversation/${conversationId}`, frame => {
          onMessage(JSON.parse(frame.body))
        })
      },
    })

    client.activate()
    clientRef.current = client

    return () => { client.deactivate() }
  }, [conversationId])

  const sendMessage = (content: string) => {
    clientRef.current?.publish({
      destination: `/app/chat/${conversationId}`,
      body: JSON.stringify({ content }),
    })
  }

  return { sendMessage }
}
