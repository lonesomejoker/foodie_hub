import { createSlice } from '@reduxjs/toolkit'
import { DEFAULT_USER } from '@/data/mockData'

const initialState = { ...DEFAULT_USER }

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUser(state, action) {
      Object.assign(state, action.payload)
    },
  },
})

export const { updateUser } = userSlice.actions
export default userSlice.reducer
