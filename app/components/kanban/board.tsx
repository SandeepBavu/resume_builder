'use client'

import {
  DndContext,
  DragEndEvent,
  closestCenter,
} from '@dnd-kit/core'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { moveCandidate } from '../../store/candidateSlice'
import Column from './column'
import { useEffect } from 'react'

const stages = [
  'Applied',
  'Screening',
  'Interview Scheduled',
  'Under Review',
  'Hired / Rejected',
]

export default function Board() {
  const dispatch = useDispatch()
  const candidates = useSelector(
    (state: RootState) => state.candidates.items
  )

  // persist
  useEffect(() => {
    localStorage.setItem('candidates', JSON.stringify(candidates))
  }, [candidates])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    dispatch(
      moveCandidate({
        id: active.id as string,
        stage: over.id as string,
      })
    )
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto">
        {stages.map((stage) => (
          <Column key={stage} stage={stage} />
        ))}
      </div>
    </DndContext>
  )
}