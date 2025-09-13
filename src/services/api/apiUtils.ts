// src/services/apiUtils.ts

import { baseURL } from "./apiConfigMain";
import { ApiResponse, ErrorResponse } from "./types";

const getToken = (): string | null => {
  return localStorage.getItem("token");
};

const getHeaders = (customHeaders: HeadersInit = {}): HeadersInit => {
  const token = getToken();
  return {
    Authorization: `Bearer ${token || ""}`,
    ...customHeaders,
  };
};

const handleResponse = async <T>(response: Response): Promise<ApiResponse<T>> => {
  const json = await response.json();

  if (!response.ok) {
    const error: ErrorResponse = {
      success: false,
      message: json.message || "An error occurred",
      error: json.error,
    };
    throw new Error(error.message);
  }

  return json;
};

const createQueryString = (params: Record<string, any>): string => {
  return Object.keys(params)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join("&");
};

const apiUtils = {
  get: async <T>(endpoint: string, params: Record<string, any> = {}, customHeaders?: HeadersInit): Promise<ApiResponse<T>> => {
    let url = `${baseURL}${endpoint}`;
    if (Object.keys(params).length > 0) {
      url += `?${createQueryString(params)}`;
    }

    const response = await fetch(url, {
      method: "GET",
      headers: getHeaders(customHeaders),
    });

    return handleResponse<T>(response);
  },

  post: async <T>(endpoint: string, data: any, customHeaders?: HeadersInit): Promise<ApiResponse<T>> => {
    const isFormData = data instanceof FormData;

    const response = await fetch(`${baseURL}${endpoint}`, {
      method: "POST",
      headers: getHeaders(
        isFormData
          ? {} // Browser will auto-set content-type for FormData
          : { "Content-Type": "application/json", ...customHeaders }
      ),
      body: isFormData ? data : JSON.stringify(data),
    });

    return handleResponse<T>(response);
  },

  postFormData: async <T>(endpoint: string, formData: FormData): Promise<ApiResponse<T>> => {
    const token = getToken();

    const response = await fetch(`${baseURL}${endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token || ""}`, // 👈 Only Authorization header, NOT content-type
        // DO NOT manually set Content-Type for FormData
      },
      body: formData,
    });

    return handleResponse<T>(response);
  },

  putFormData: async <T>(endpoint: string, formData: FormData): Promise<ApiResponse<T>> => {
    const token = getToken();

    const response = await fetch(`${baseURL}${endpoint}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token || ""}`, // Only Authorization header, NOT content-type
        // DO NOT manually set Content-Type for FormData
      },
      body: formData,
    });

    return handleResponse<T>(response);
  },


  put: async <T>(endpoint: string, data: any, customHeaders?: HeadersInit): Promise<ApiResponse<T>> => {
    const isFormData = data instanceof FormData;

    const response = await fetch(`${baseURL}${endpoint}`, {
      method: "PUT",
      headers: getHeaders(
        isFormData
          ? {}
          : { "Content-Type": "application/json", ...customHeaders }
      ),
      body: isFormData ? data : JSON.stringify(data),
    });

    return handleResponse<T>(response);
  },

  delete: async <T>(endpoint: string, customHeaders?: HeadersInit): Promise<ApiResponse<T>> => {
    const response = await fetch(`${baseURL}${endpoint}`, {
      method: "DELETE",
      headers: getHeaders(customHeaders),
    });

    return handleResponse<T>(response);
  },
};

export default apiUtils;
