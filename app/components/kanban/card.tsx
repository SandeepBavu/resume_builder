'use client'

import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Candidate } from '../../store/candidateSlice'

export default function Card({ candidate }: { candidate: Candidate }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: candidate.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
  }

  const getColor = () => {
    if (candidate.score >= 80) return 'bg-green-500'
    if (candidate.score >= 50) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white p-3 rounded shadow cursor-grab"
    >
      <h3 className="font-medium">{candidate.name}</h3>
      <p className="text-sm text-gray-500">{candidate.role}</p>
      <p className="text-sm">{candidate.experience} yrs</p>

      <span
        className={`text-white text-xs px-2 py-1 rounded mt-2 inline-block ${getColor()}`}
      >
        {candidate.score}
      </span>
    </div>
  )
}