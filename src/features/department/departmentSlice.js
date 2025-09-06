import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  departments: [],
  department: []
};

const departmentSlice = createSlice({
  name: "department",
  initialState,
  reducers: {
    handleGetDepartment: (state, action) => {
      state.departments = action.payload;
    },
    handleSingleDepartment: (state, action) => {
      state.department = action.payload;
    },
  },
});

export const {
  handleGetDepartment,
  handleSingleDepartment,
} = departmentSlice.actions;
export default departmentSlice.reducer;
