import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { corporateTrend, investmentGrowth } from '../data/mockData'
import { fetchAllDeals } from '../services/dealService'
import { fetchInvestorProfile, fetchInvestors } from '../services/investorService'

export const loadDashboard = createAsyncThunk('dashboard/load', async () => {
  const [deals, investors, profile] = await Promise.all([fetchAllDeals(), fetchInvestors(), fetchInvestorProfile()])
  return { deals, investors, profile, investmentGrowth, corporateTrend }
})

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    status: 'idle',
    error: null,
    deals: [],
    investors: [],
    profile: null,
    investmentGrowth: [],
    corporateTrend: [],
    lastLoaded: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadDashboard.pending, (state) => {
        state.status = state.lastLoaded ? 'refreshing' : 'loading'
        state.error = null
      })
      .addCase(loadDashboard.fulfilled, (state, action) => {
        Object.assign(state, action.payload)
        state.status = 'succeeded'
        state.lastLoaded = Date.now()
      })
      .addCase(loadDashboard.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default dashboardSlice.reducer
