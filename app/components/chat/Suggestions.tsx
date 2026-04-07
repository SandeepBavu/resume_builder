export default function Suggestions({ items, onClick }: any) {
  return (
    <div className="p-3 flex flex-wrap gap-2 border-b">
      {items.map((q: string, i: number) => (
        <button
          key={i}
          onClick={() => onClick(q)}
          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
        >
          {q}
        </button>
      ))}
    </div>
  )
}