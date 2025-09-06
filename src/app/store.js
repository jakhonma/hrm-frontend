import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "../features/department/departmentSlice"
import employeeReducer from "../features/employee/employeeSlice"

export const store = configureStore({
  reducer: {
    department: departmentReducer,
    employee: employeeReducer,
  },
});
