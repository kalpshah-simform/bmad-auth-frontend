import axios from "axios";

const ACCESS_KEY = "bmad_access_token";
const REFRESH_KEY = "bmad_refresh_token";

function getStoredAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

function getStoredRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

function setTokens({ token, refreshToken }) {
  if (token) localStorage.setItem(ACCESS_KEY, token);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
}

function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

function decodeJwt(token) {
  try {
    const [, payload] = token.split(".");
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch (e) {
    return null;
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/",
  headers: { "Content-Type": "application/json" },
});

// Refresh handling helpers
let isRefreshing = false;
let refreshSubscribers = [];

function onRefreshed(token) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

function addRefreshSubscriber(cb) {
  refreshSubscribers.push(cb);
}

async function refreshToken() {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) throw new Error("no refresh token");
  const res = await axios.post(
    (import.meta.env.VITE_API_URL || "/") + "auth/refresh",
    { refreshToken },
  );
  const data = res.data;
  setTokens({ token: data.token, refreshToken: data.refreshToken });
  return data.token;
}

// Request interceptor to attach Authorization header
api.interceptors.request.use((cfg) => {
  const token = getStoredAccessToken();
  if (token) cfg.headers = { ...cfg.headers, Authorization: `Bearer ${token}` };
  return cfg;
});

// Response interceptor to handle 401 and refresh
api.interceptors.response.use(
  (r) => r,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          addRefreshSubscriber((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;
      try {
        const newToken = await refreshToken();
        onRefreshed(newToken);
        isRefreshing = false;
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (err) {
        isRefreshing = false;
        clearTokens();
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  },
);

export {
  api,
  setTokens,
  clearTokens,
  getStoredAccessToken as getAccessToken,
  getStoredRefreshToken as getRefreshToken,
  decodeJwt,
};
