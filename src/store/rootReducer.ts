import { combineReducers } from '@reduxjs/toolkit';
import { usersSlice } from './slices/users/userSlice';
import { authSlice } from './slices/auth/authSlice';

const rootReducer = combineReducers({
    auth: authSlice.reducer,
    users: usersSlice.reducer,
});

export default rootReducer;