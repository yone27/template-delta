import { createSlice } from "@reduxjs/toolkit";
import { ILocalStorage } from "../../../shared";

const user: string | null = localStorage.getItem("user");

let objetLocalStorage: ILocalStorage | null;
let state = "";
let setUser = {};
if (user) {
  objetLocalStorage = JSON.parse(user);

  if (localStorage.getItem("token")) {
    state = "authenticated";
    setUser = {
      fullName: objetLocalStorage?.fullName
    };
  } else {
    state = "not-authenticated";
    setUser = {};
  }
}

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    status: state, //authenticated, not-authenticated
    user: setUser,
    errorMessage: undefined,
    isHasOtp: false,
    emailTemp: "",
    passTemp: ""
  },
  reducers: {
    onCheking: (state /* action */) => {
      state.status = "checking";
      state.user = {};
      state.errorMessage = undefined;
    },
    onLogin: (state, { payload }) => {
      state.status = "authenticated";
      state.user = payload;
      state.errorMessage = undefined;
    },
    onLogout: (state, { payload }: { payload?: undefined }) => {
      state.status = "not-authenticated";
      state.user = {};
      state.errorMessage = payload;
    },
    onClearErrorMessage: (state) => {
      state.errorMessage = undefined;
    },
    setIsHasOtp: (state, { payload }) => {
      state.isHasOtp = payload;
    },
    setTemporalInputs: (state, { payload }) => {
      state.emailTemp = payload.email;
      state.passTemp = payload.pass;
    }
  }
});
// Action creators are generated for each case reducer function
export const {
  onCheking,
  onLogin,
  onLogout,
  onClearErrorMessage,
  setIsHasOtp,
  setTemporalInputs
} = authSlice.actions;
