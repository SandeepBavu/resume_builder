'use client'

import { useState, useEffect } from 'react'
import MessageList from './chat/MessageList'
import ChatInput from './chat/ChatInput'
import Suggestions from './chat/Suggestions'

export default function Chat({ resume }: { resume: string }) {
  const [messages, setMessages] = useState<any[]>([])
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSuggestions()
  }, [])

  const fetchSuggestions = async () => {
    const res = await fetch('/api/suggestions', {
      method: 'POST',
      body: JSON.stringify({ resume }),
    })
    const data = await res.json()
    setSuggestions(data.questions)
  }

  const sendMessage = async (text: string) => {
    setLoading(true)

    const newMessages = [...messages, { role: 'user', content: text }]
    setMessages(newMessages)

  const res = await fetch('/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ resume, messages: newMessages }),
})

    const data = await res.json()

    setMessages([...newMessages, { role: 'assistant', content: data.answer }])
    setLoading(false)
  }

  return (
    <>
      <Suggestions items={suggestions} onClick={sendMessage} />
      <MessageList messages={messages} loading={loading} />
      <ChatInput onSend={sendMessage} />
    </>
  )
}