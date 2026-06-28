import api from "../lib/axios";


export const register = async (data) => {

const response = await api.post("/auth/register", data);
return response.data;

};

export const verifyRegisterOTP = async (data) => {
  const response = await api.post("/auth/verify-register-otp", data);
  return response.data;
}

export const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
}

export const verifyLoginOTP = async (data) => {
  const response = await api.post("/auth/verify-login-otp", data);
  return response.data;
}

export const refresh = async () => {
  const response = await api.post("/auth/refresh");
  return response.data;
};

export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
}

export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data;
}

export const googleLogin =  () => {
window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
}

export const githubLogin =  () => {   
window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/github`;
}