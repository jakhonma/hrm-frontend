import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employeeHeads: [],
};

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {
    handleGetEmployeeHeads: (state, action) => {
      state.employeeHeads = action.payload;
    },
  },
});

export const {
  handleGetEmployeeHeads,
} = employeeSlice.actions;
export default employeeSlice.reducer;
