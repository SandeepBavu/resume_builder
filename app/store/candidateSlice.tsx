import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Candidate = {
  id: string
  name: string
  role: string
  score: number
  experience: number
  stage: string
}

type State = {
  items: Candidate[]
}

const initialState: State = {
  items: [
    {
      id: '1',
      name: 'Ayesha Khan',
      role: 'Frontend Developer',
      score: 87,
      experience: 6,
      stage: 'Applied',
    },
    {
      id: '2',
      name: 'Rahul Mehta',
      role: 'Backend Developer',
      score: 72,
      experience: 4,
      stage: 'Screening',
    },
  ],
}

const slice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    moveCandidate: (
      state,
      action: PayloadAction<{ id: string; stage: string }>
    ) => {
      const c = state.items.find((i) => i.id === action.payload.id)
      if (c) c.stage = action.payload.stage
    },
    setState: (state, action: PayloadAction<Candidate[]>) => {
      state.items = action.payload
    },
  },
})

export const { moveCandidate, setState } = slice.actions
export default slice.reducer