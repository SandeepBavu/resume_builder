export default function MessageList({ messages, loading }: any) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((m: any, i: number) => (
        <div
          key={i}
          className={`flex ${
            m.role === 'user' ? 'justify-end' : 'justify-start'
          }`}
        >
          <div
            className={`px-4 py-2 rounded-lg max-w-[70%] ${
              m.role === 'user'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200'
            }`}
          >
            {m.content}
          </div>
        </div>
      ))}

      {loading && <p className="text-gray-400">AI is thinking...</p>}
    </div>
  )
}