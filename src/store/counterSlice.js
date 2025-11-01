import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'counter2',
  initialState: {
    value: 0
  },
  reducers: {
    increment: state => {
      state.value += 1
    },
    decrement: state => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions
export const selectCount2 = (state) => state.counter_2.value
export default counterSlice.reducer