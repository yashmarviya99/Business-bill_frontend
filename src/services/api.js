import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("businessBillAccessToken");
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const activeCompanyId = sessionStorage.getItem("businessBillActiveCompanyId");
    const activeFinancialYearId = sessionStorage.getItem("businessBillActiveFinancialYearId");
    const activeBranchId = sessionStorage.getItem("businessBillActiveBranchId");

    if (activeCompanyId) {
      config.headers["x-company-id"] = activeCompanyId;
      if (config.method === "get") {
        config.params = config.params || {};
        if (!config.params.companyId) {
          config.params.companyId = activeCompanyId;
        }
        if (activeBranchId && !config.params.branchId) {
          config.params.branchId = activeBranchId;
        }
        if (activeFinancialYearId && !config.params.financialYearId) {
          config.params.financialYearId = activeFinancialYearId;
        }
      } else if (config.data && typeof config.data === "object" && !(config.data instanceof FormData)) {
        if (!config.data.companyId) {
          config.data.companyId = activeCompanyId;
        }
        if (activeBranchId && !config.data.branchId) {
          config.data.branchId = activeBranchId;
        }
        if (activeFinancialYearId && !config.data.financialYearId) {
          config.data.financialYearId = activeFinancialYearId;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!error.response) {
      return Promise.reject({
        success: false,
        message: "Server is not reachable. Please check whether the backend server is running.",
        originalError: error,
      });
    }

    const originalRequest = error.config;
    const status = error.response.status;
    const requestUrl = originalRequest?.url || "";
    const isAuthEndpoint =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/admin/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/admin/register") ||
      requestUrl.includes("/auth/refresh");

    if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true })
            .finally(() => {
              refreshPromise = null;
            });
        }
        const refreshRes = await refreshPromise;
        const newToken = refreshRes?.data?.accessToken;
        if (newToken) {
          localStorage.setItem("businessBillAccessToken", newToken);
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }
        return api(originalRequest);
      } catch {
        localStorage.removeItem("businessBillAccessToken");
      }
    }

    const data = error.response.data || {};
    let message = data.message || "Something went wrong.";

    return Promise.reject({
      success: false,
      message,
      status,
      data,
    });
  }
);

export default api;