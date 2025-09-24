import { createSlice } from "@reduxjs/toolkit";
import { UsersEntities } from '../../../Entities/Users/UsersEntities';

// Define a type for the slice state
interface UsersState {
  data: UsersEntities[],
  viewUser: UsersEntities,
  count: any;
  errorMessage: any
}

// Define the initial state using that type
const initialState: UsersState = {
  data: [],
  viewUser: {},
  count:"",
  errorMessage: undefined,
}
export const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
      onGetUsers: (state, { payload }) => {
        state.data = payload.data;
        state.viewUser = {};
        state.count = payload.count;
        state.errorMessage = undefined;
      },
      onviewUser: (state, { payload } ) => {
        state.viewUser= payload;
        state.errorMessage = undefined;
      },
      onLogoutUsers: (state) => {
        state.data = [];
        state.viewUser = {};
        state.errorMessage = undefined;
        state.count = "";
      },
      onClearUserErrorMessage: (state) => {
        state.errorMessage = undefined;
      },
    },
  });

  export const { onGetUsers, onviewUser, onLogoutUsers, onClearUserErrorMessage } =
  usersSlice.actions;
