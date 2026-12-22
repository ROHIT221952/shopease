
import api from "./api";

// Login user with DummyJSON API
export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", {
    username: credentials.username,
    password: credentials.password,
    expiresInMins: 60,
  });

  return response.data;
};

// Fetch logged-in user profile
export const getUserProfile = async (token) => {
  const response = await api.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
