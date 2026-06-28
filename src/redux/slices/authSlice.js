'use client';
import {
  login,
  verifyLoginOTP as verifyLoginOTPService,
  register,
  verifyRegisterOTP as verifyRegisterOTPService,
  logout,
  getMe,
  refresh,
} from "@/services/auth.service";
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong";

const persistAccessToken = (token) => {
  if (typeof window !== "undefined" && token) {
    localStorage.setItem("accessToken", token);
  }
};

const clearPersistedToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
  }
};

const initialState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  message: null,
  otpStep: false,
  pendingEmail: null,
  initialized: false,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const response = await login(data);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const verifyLoginOtp = createAsyncThunk(
  "auth/verify-login-otp",
  async (data, { rejectWithValue }) => {
    try {
      const response = await verifyLoginOTPService(data);
      persistAccessToken(response.accessToken);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logout();
      clearPersistedToken();
      return response;
    } catch (error) {
      clearPersistedToken();
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const response = await register(data);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const verifyRegisterOTP = createAsyncThunk(
  "auth/verify-register-otp",
  async (data, { rejectWithValue }) => {
    try {
      const response = await verifyRegisterOTPService(data);
      persistAccessToken(response.accessToken);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const refreshSession = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const response = await refresh();
      persistAccessToken(response.accessToken);
      return response;
    } catch (error) {
      clearPersistedToken();
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const getMeUser = createAsyncThunk(
  "auth/getMe",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMe();
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const initializeAuth = createAsyncThunk(
  "auth/initialize",
  async (_, { rejectWithValue }) => {
    try {
      const response = await refresh();
      persistAccessToken(response.accessToken);
      return response;
    } catch (error) {
      clearPersistedToken();
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetOtpStep: (state) => {
      state.otpStep = false;
      state.pendingEmail = null;
      state.message = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
        state.otpStep = true;
        state.pendingEmail = action.payload.email;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyLoginOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyLoginOtp.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
        state.otpStep = false;
        state.pendingEmail = null;
      })
      .addCase(verifyLoginOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = null;
        state.otpStep = false;
        state.pendingEmail = null;
        state.message = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
        state.otpStep = true;
        state.pendingEmail = action.payload.email;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyRegisterOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyRegisterOTP.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
        state.otpStep = false;
        state.pendingEmail = null;
      })
      .addCase(verifyRegisterOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(refreshSession.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(refreshSession.rejected, (state) => {
        state.accessToken = null;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(getMeUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMeUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
      })
      .addCase(getMeUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.accessToken = action.payload.accessToken;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.loading = false;
        state.initialized = true;
        state.accessToken = null;
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError, resetOtpStep } = authSlice.actions;

export default authSlice.reducer;
