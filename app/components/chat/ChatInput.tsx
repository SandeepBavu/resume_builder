'use client'

import { useState } from 'react'

export default function ChatInput({ onSend }: any) {
  const [text, setText] = useState('')

  return (
    <div className="border-t p-3 flex gap-2">
      <input
        className="flex-1 border px-3 py-2 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={() => {
          onSend(text)
          setText('')
        }}
        className="bg-blue-600 text-white px-4 rounded"
      >
        Send
      </button>
    </div>
  )
}