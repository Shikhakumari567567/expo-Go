import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginRequest, registerRequest, logoutRequest, getCurrentUser } from "../../services/authService";

export const login = createAsyncThunk("auth/login", loginRequest);
export const register = createAsyncThunk("auth/register", registerRequest);
export const loadUser = createAsyncThunk("auth/loadUser", getCurrentUser);
export const logout = createAsyncThunk("auth/logout", async () => { await logoutRequest(); });

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, loading: false, error: null },
  reducers: { clearAuthError(state) { state.error = null; } },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(login.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(register.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(register.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(register.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(loadUser.fulfilled, (s, a) => { s.user = a.payload; })
      .addCase(loadUser.rejected, (s) => { s.user = null; })
      .addCase(logout.fulfilled, (s) => { s.user = null; });
  }
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
