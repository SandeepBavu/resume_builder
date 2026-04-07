'use client'

import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store/store'
import { move } from '../store/candidateSlice'

const stages = ['Applied', 'Screening', 'Interview']

export default function Board() {
  const dispatch = useDispatch()
  const candidates = useSelector((s: RootState) => s.candidates.items)

  return (
    <div className="flex gap-4 p-4">
      {stages.map((stage) => (
        <div key={stage} className="w-1/3 bg-gray-100 p-3 rounded">
          <h3>{stage}</h3>

          {candidates
            .filter((c) => c.stage === stage)
            .map((c) => (
              <div
                key={c.id}
                className="bg-white p-2 my-2 rounded shadow cursor-pointer"
                onClick={() =>
                  dispatch(move({ id: c.id, stage: 'Interview' }))
                }
              >
                {c.name}
              </div>
            ))}
        </div>
      ))}
    </div>
  )
}