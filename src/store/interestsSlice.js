import { createSlice } from '@reduxjs/toolkit'

const readInterests = () => {
  if (typeof window === 'undefined') {
    return []
  }
  try {
    return JSON.parse(window.localStorage.getItem('bharat-interests')) ?? []
  } catch {
    return []
  }
}

const persist = (items) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('bharat-interests', JSON.stringify(items))
  }
}

const interestsSlice = createSlice({
  name: 'interests',
  initialState: {
    ids: readInterests(),
  },
  reducers: {
    toggleInterest(state, action) {
      const id = action.payload
      state.ids = state.ids.includes(id) ? state.ids.filter((item) => item !== id) : [...state.ids, id]
      persist(state.ids)
    },
  },
})

export const { toggleInterest } = interestsSlice.actions
export default interestsSlice.reducer
