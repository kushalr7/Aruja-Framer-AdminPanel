// src/services/types.ts

import { DriverData } from "@/features/driver/types";

export interface ApiResponse<T> {
  map(arg0: (driver: any) => DriverData): import("react").SetStateAction<import("../../features/driver/types").DriverData[]>;
  success: boolean;
  data: T;
  message: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: { id: number; name: string; email: string; role: string };
}