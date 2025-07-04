import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface TasksMetricsState {
  totalCount: number
  completedCount: number
  incompleteCount: number
}

const initialState: TasksMetricsState = {
  totalCount: 0,
  completedCount: 0,
  incompleteCount: 0,
}

const tasksSlice = createSlice({
  name: 'tasksMetrics',
  initialState,
  reducers: {
    setCounts: (
      state,
      action: PayloadAction<{
        total: number
        completed: number
        incomplete: number
      }>
    ) => {
      state.totalCount = action.payload.total
      state.completedCount = action.payload.completed
      state.incompleteCount = action.payload.incomplete
    },
  },
})

export const { setCounts } = tasksSlice.actions
export default tasksSlice.reducer
