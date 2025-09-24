import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface CommonsSelectState {
  transactionTypeSelect: string,
}

// Define the initial state using that type
const initialState: CommonsSelectState = {
    transactionTypeSelect: '3',
}

export const commonsSelectSlice = createSlice({
  name: 'commonsSelect',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setTransactionTypeSelect: ( state , action: PayloadAction<string> ) => {
        state.transactionTypeSelect = action.payload;
    },
  },
})

export const {
    setTransactionTypeSelect,
 } = commonsSelectSlice.actions;