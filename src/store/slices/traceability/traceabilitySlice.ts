import { createSlice } from "@reduxjs/toolkit";
import { TraceabilityEntities } from "../../../Entities/Commons/TraceabilityEntities";

interface TraceabilityState {
  data: TraceabilityEntities[];
  count: number;
  limit: number;
  offset: number;
  errorMessage: string | undefined;
}

const initialState: TraceabilityState = {
  data: [],
  count: 0,
  limit: 1,
  offset: 0,
  errorMessage: ""
};

export const traceabilitySlice = createSlice({
  name: "traceability",
  initialState,
  reducers: {
    setTraceabilities: (state, { payload }) => {
      state.data = payload.data;
      state.count = payload.count;
      state.limit = payload.limit;
      state.offset = payload.offset;
      state.errorMessage = undefined;
    },
    clearTraceabilities: (state) => {
      state.data = [];
      state.limit = 1;
      state.offset = 0;
      state.errorMessage = "";
    }
  }
});

export const { setTraceabilities, clearTraceabilities } = traceabilitySlice.actions;
