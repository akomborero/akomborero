import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  userRole: 'admin' | 'tenant' | 'landlord' | null
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  userRole: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken?: string; userRole: AuthState['userRole'] }>
    ) => {
      state.accessToken = action.payload.accessToken
      if (action.payload.refreshToken) state.refreshToken = action.payload.refreshToken
      state.userRole = action.payload.userRole
    },
    logout: (state) => {
      state.accessToken = null
      state.refreshToken = null
      state.userRole = null
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
