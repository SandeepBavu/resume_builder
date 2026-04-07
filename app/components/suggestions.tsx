'use client'

export default function Suggestions({
  items,
  onClick,
}: {
  items: string[]
  onClick: (q: string) => void
}) {
  return (
    <div className="flex gap-2 p-3 flex-wrap">
      {items.map((q, i) => (
        <button
          key={i}
          onClick={() => onClick(q)}
          className="px-3 py-1 bg-blue-100 rounded-full"
        >
          {q}
        </button>
      ))}
    </div>
  )
}