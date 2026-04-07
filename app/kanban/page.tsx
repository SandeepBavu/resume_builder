'use client'

import Board from '../components/kanban/board';
import FilterBar from '../components/kanban/FilterBar'

export default function KanbanPage() {
  return (
    <div className="h-screen">
      <div className="h-16 border-b flex items-center px-6">
        <h1 className="font-semibold text-lg">Candidate Pipeline</h1>
      </div>
<FilterBar />
      <Board />
    </div>
  )
}