'use client'

import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import Card from './card'
import { useDroppable } from '@dnd-kit/core'

export default function Column({ stage }: { stage: string }) {
  const { setNodeRef } = useDroppable({ id: stage })

  const candidates = useSelector((state: RootState) =>
    state.candidates.items.filter((c) => c.stage === stage)
  )

  return (
    <div
      ref={setNodeRef}
      className="w-72 bg-gray-100 rounded p-3 flex-shrink-0"
    >
      <h2 className="font-semibold mb-3">
        {stage} ({candidates.length})
      </h2>

      <div className="space-y-2">
        {candidates.map((c) => (
          <Card key={c.id} candidate={c} />
        ))}
      </div>
    </div>
  )
}