import { createSlice } from "@reduxjs/toolkit";
import employees from "./data/employees.json"; 

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: employees
  },
  reducers: {}
});

export const selectEmployees = (state) => state.employees.list;
export default employeeSlice.reducer;
