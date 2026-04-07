'use client'

import { useDispatch } from 'react-redux'
import { setState } from '../../store/candidateSlice'

export default function FilterBar() {
  const dispatch = useDispatch()

  const clear = () => {
    localStorage.removeItem('filters')
    window.location.reload()
  }

  return (
    <div className="flex gap-3 p-4 border-b">
      <select className="border p-2 rounded">
        <option>All Roles</option>
        <option>Frontend Developer</option>
        <option>Backend Developer</option>
      </select>

      <input type="number" placeholder="Min Score" className="border p-2" />
      <input type="number" placeholder="Max Score" className="border p-2" />

      <button onClick={clear} className="bg-gray-200 px-3 rounded">
        Clear
      </button>
    </div>
  )
}