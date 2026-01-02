import axios from 'axios';
import type {
  Organization,
  OrganizationCreate,
  OrganizationUpdate,
  OrganizationListResponse,
  Location,
  LocationCreate,
  LocationUpdate,
  LocationListResponse,
  CameraListResponse,
  Detection,
  DashboardStats,
  OrganizationStats,
  ProcessingStatus,
  HealthResponse,
} from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8010';
const API_V1_PREFIX = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper to set API token for authenticated requests
export const setApiToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['X-API-Token'] = token;
  } else {
    delete api.defaults.headers.common['X-API-Token'];
  }
};

// Organization API
export const organizationApi = {
  getAll: (skip = 0, limit = 100) =>
    api.get<OrganizationListResponse>(`${API_V1_PREFIX}/organizations/`, { params: { skip, limit } }),

  getById: (id: number) =>
    api.get<Organization>(`${API_V1_PREFIX}/organizations/${id}`),

  search: (q: string, skip = 0, limit = 100) =>
    api.get<OrganizationListResponse>(`${API_V1_PREFIX}/organizations/search`, { params: { q, skip, limit } }),

  create: (data: OrganizationCreate) =>
    api.post<Organization>(`${API_V1_PREFIX}/organizations/`, data),

  update: (id: number, data: OrganizationUpdate) =>
    api.put<Organization>(`${API_V1_PREFIX}/organizations/${id}`, data),

  delete: (id: number) =>
    api.delete(`${API_V1_PREFIX}/organizations/${id}`),

  regenerateToken: (id: number) =>
    api.post<Organization>(`${API_V1_PREFIX}/organizations/${id}/regenerate-token`),
};

// Location API
export const locationApi = {
  getAll: (skip = 0, limit = 100, orgId?: number) =>
    api.get<LocationListResponse>(`${API_V1_PREFIX}/locations/`, {
      params: { skip, limit, org_id: orgId }
    }),

  getById: (id: number) =>
    api.get<Location>(`${API_V1_PREFIX}/locations/${id}`),

  getByOrganization: (orgId: number, skip = 0, limit = 100) =>
    api.get<LocationListResponse>(`${API_V1_PREFIX}/locations/organization/${orgId}`, {
      params: { skip, limit }
    }),

  create: (data: LocationCreate) =>
    api.post<Location>(`${API_V1_PREFIX}/locations/`, data),

  update: (id: number, data: LocationUpdate) =>
    api.put<Location>(`${API_V1_PREFIX}/locations/${id}`, data),

  delete: (id: number) =>
    api.delete(`${API_V1_PREFIX}/locations/${id}`),
};

// Camera API
export const cameraApi = {
  getAll: (skip = 0, limit = 100, orgId?: number) =>
    api.get<CameraListResponse>(`${API_V1_PREFIX}/cameras/`, {
      params: { skip, limit, org_id: orgId },
    }),

  getById: (id: number) =>
    api.get(`${API_V1_PREFIX}/cameras/${id}`),

  getByOrganization: (orgId: number, skip = 0, limit = 100) =>
    api.get<CameraListResponse>(`${API_V1_PREFIX}/cameras/organization/${orgId}`, {
      params: { skip, limit },
    }),
};

// ANPR Detection API
export const detectionApi = {
  getAll: (skip = 0, limit = 100, statusFilter?: ProcessingStatus, cameraId?: string, orgId?: number) =>
    api.get<Detection[]>(`${API_V1_PREFIX}/anpr/detections`, {
      params: { skip, limit, status_filter: statusFilter, camera_id: cameraId, organization_id: orgId },
    }),

  getById: (id: number) =>
    api.get<Detection>(`${API_V1_PREFIX}/anpr/detection/${id}`),

  getByClientId: (clientId: string) =>
    api.get<Detection>(`${API_V1_PREFIX}/anpr/detection/client/${clientId}`),

  searchByPlate: (plate: string, skip = 0, limit = 100) =>
    api.get<Detection[]>(`${API_V1_PREFIX}/anpr/detections`, {
      params: { skip, limit, plate },
    }),
};

// ANPR Upload API
export const anprApi = {
  upload: (formData: FormData) =>
    api.post(`${API_V1_PREFIX}/anpr/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};

// Admin API (Super Admin only)
export const adminApi = {
  getAllOrganizations: (skip = 0, limit = 100) =>
    api.get<{ total_organizations: number; organizations: OrganizationStats[] }>(
      `${API_V1_PREFIX}/admin/organizations`,
      { params: { skip, limit } }
    ),

  getOrganizationStats: (orgId: number) =>
    api.get<OrganizationStats>(`${API_V1_PREFIX}/admin/organizations/${orgId}/stats`),

  getSystemStats: () =>
    api.get<DashboardStats>(`${API_V1_PREFIX}/admin/stats`),
};

// Dashboard API (uses admin stats now)
export const dashboardApi = {
  getStats: () => adminApi.getSystemStats(),
};

// Health API
export const healthApi = {
  check: () =>
    api.get<HealthResponse>('/health'),
};

export default api;
