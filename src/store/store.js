import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from './dashboardSlice'
import dealsReducer from './dealsSlice'
import interestsReducer from './interestsSlice'

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    deals: dealsReducer,
    interests: interestsReducer,
  },
})
