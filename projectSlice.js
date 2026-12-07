import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchMyProjects } from "../../services/projectService";

export const loadProjects = createAsyncThunk("projects/load", fetchMyProjects);

const projectSlice = createSlice({
  name: "projects",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(loadProjects.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loadProjects.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(loadProjects.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  }
});
export default projectSlice.reducer;
